# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


class ReassignWishlists(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        if field_value:
            data = field_value
        else:
            data = ''
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return jsonify({'username': username}), 201
