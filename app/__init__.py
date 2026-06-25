from flask import Flask, render_template, redirect
from flask_login import current_user, login_required

from app.config import Config
from app.extensions import db, migrate, login_manager

from app.models import User
from app.models.product import Product
from app.models.cart import Cart
from app.models.order import Order

from app.auth import auth_bp
from app.admin import admin_bp


def create_app():
    app = Flask(__name__)

    app.config.from_object(Config)

    db.init_app(app)
    migrate.init_app(app, db)

    login_manager.init_app(app)
    login_manager.login_view = "auth.login"

    app.register_blueprint(auth_bp)
    app.register_blueprint(admin_bp)

    # ---------------- Global User ---------------- #

    @app.context_processor
    def inject_user():
        return dict(current_user=current_user)

    # ---------------- Home ---------------- #

    @app.route("/")
    def home():
        return render_template("home.html")

    # ---------------- Admin Dashboard ---------------- #

    @app.route("/admin-dashboard")
    @login_required
    def admin_dashboard():

        if current_user.role != "admin":
            return redirect("/products")

        total_users = User.query.count()
        total_products = Product.query.count()
        total_orders = Order.query.count()

        return render_template(
            "admin_dashboard.html",
            user=current_user,
            total_users=total_users,
            total_products=total_products,
            total_orders=total_orders
        )

    # ---------------- Products ---------------- #

    @app.route("/products")
    @login_required
    def products():

        products = Product.query.all()

        return render_template(
            "products.html",
            products=products
        )

    @app.route("/product/<int:id>")
    @login_required
    def product_detail(id):

        product = Product.query.get_or_404(id)

        return render_template(
            "product_detail.html",
            product=product
        )

    # ---------------- Cart ---------------- #

    @app.route("/add-to-cart/<int:id>", methods=["POST"])
    @login_required
    def add_to_cart(id):

        cart_item = Cart(
            user_id=current_user.id,
            product_id=id,
            quantity=1
        )

        db.session.add(cart_item)
        db.session.commit()

        return redirect("/cart")

    @app.route("/cart")
    @login_required
    def cart():

        cart_items = Cart.query.filter_by(
            user_id=current_user.id
        ).all()

        return render_template(
            "cart.html",
            cart_items=cart_items
        )

    # ---------------- Orders ---------------- #

    @app.route("/place-order", methods=["POST"])
    @login_required
    def place_order():

        cart_items = Cart.query.filter_by(
            user_id=current_user.id
        ).all()

        for item in cart_items:

            order = Order(
                user_id=item.user_id,
                product_id=item.product_id,
                quantity=item.quantity
            )

            db.session.add(order)
            db.session.delete(item)

        db.session.commit()

        return redirect("/profile")

    # ---------------- Profile ---------------- #

    @app.route("/profile")
    @login_required
    def profile():

        if current_user.role == "admin":
            return redirect("/admin-dashboard")

        return render_template(
            "profile.html",
            user=current_user
        )

    return app


@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))