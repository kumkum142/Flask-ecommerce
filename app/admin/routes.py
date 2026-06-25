from app.admin import admin_bp
from flask import render_template, request, redirect
from flask_login import login_required, current_user

from app.models.product import Product
from app.extensions import db


@admin_bp.route("/add-product", methods=["GET", "POST"])
@login_required
def add_product():

    # Sirf Admin ko access
    if current_user.role != "admin":
        return redirect("/products")

    if request.method == "POST":

        product = Product(
            name=request.form["name"],
            price=request.form["price"],
            description=request.form["description"],
            stock=request.form["stock"]
        )

        db.session.add(product)
        db.session.commit()

        return redirect("/products")

    return render_template("add_product.html")