"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_bcrypt import Bcrypt
import jwt
import datetime
from flask import current_app as app

api = Blueprint('api', __name__)

bcrypt = Bcrypt()

# Allow CORS requests to this API
CORS(api, resources={r"/*": {"origins": "*"}})


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200


# y SIGNUP
@api.route('/signup', methods=['POST'])
def signup():
    body = request.get_json()

    if not body.get("email") or not body.get("password"):
        return jsonify({"msg": "Missing email or password"}), 400

    existing_user = User.query.filter_by(email=body["email"]).first()
    if existing_user:
        return jsonify({"msg": "User already exists"}), 400

    hashed_password = bcrypt.generate_password_hash(body["password"]).decode("utf-8")

    new_user = User(
    email=body["email"],
    password=hashed_password,
    is_active=True
)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "User created"}), 201


# LOGIN
@api.route('/login', methods=['POST'])
def login():
    body = request.get_json()

    if not body.get("email") or not body.get("password"):
        return jsonify({"msg": "Missing email or password"}), 400

    user = User.query.filter_by(email=body["email"]).first()

    if not user or not bcrypt.check_password_hash(user.password, body["password"]):
        return jsonify({"msg": "Bad credentials"}), 401

    token = jwt.encode({
        "user_id": user.id,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1)
    }, app.config["SECRET_KEY"], algorithm="HS256")

    return jsonify({"token": token}), 200