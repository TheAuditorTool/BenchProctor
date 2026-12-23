# SPDX-License-Identifier: Apache-2.0
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db
import contextvars


preset_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reserve_coupons():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    preset_record.set(field_value)
    data = preset_record.get()
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/coupons/reserve", view_func=reserve_coupons, methods=["POST"])
