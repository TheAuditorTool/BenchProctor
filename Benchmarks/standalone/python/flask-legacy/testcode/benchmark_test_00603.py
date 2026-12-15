# SPDX-License-Identifier: Apache-2.0
import bcrypt
from flask import Blueprint, request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("price_patients", __name__)


@bp.post("/price", endpoint="patients_price")
def price_patients():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    password_hash = bcrypt.hashpw(str(raw_body).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return jsonify({'username': username}), 201
