# SPDX-License-Identifier: Apache-2.0
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def extend_batches():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = f'{field_value!s}'
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/batches/extend", view_func=extend_batches, methods=["POST"])
