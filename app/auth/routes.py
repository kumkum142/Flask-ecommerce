# Register
# Login
# Logout

from app.auth import auth_bp
from flask import render_template, request, redirect
from app.models.user import User
from app.extensions import db
from werkzeug.security import generate_password_hash, check_password_hash
from flask_login import login_user, logout_user


@auth_bp.route("/register", methods=["GET", "POST"])
def register():

    if request.method == "POST":

        user = User(
            username=request.form["username"],
            email=request.form["email"],
            password_hash=generate_password_hash(
                request.form["password"]
            ),
            role="customer"
        )

        db.session.add(user)
        db.session.commit()

        return redirect("/login")

    return render_template("register.html")


@auth_bp.route("/login", methods=["GET", "POST"])
def login():

    if request.method == "POST":

        email = request.form["email"]
        password = request.form["password"]

        user = User.query.filter_by(email=email).first()

        if user and check_password_hash(
            user.password_hash,
            password
        ):

            login_user(user)

            if user.role == "admin":
                return redirect("/admin-dashboard")

            return redirect("/products")

        return "Invalid Credentials"

    return render_template("login.html")


@auth_bp.route("/logout")
def logout():

    logout_user()

    return redirect("/login")