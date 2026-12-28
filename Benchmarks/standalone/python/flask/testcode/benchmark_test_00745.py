# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


class ReviewPositions(MethodView):
    def post(self):
        title = request.form.get('field', '')
        title = create_model('_RequestModel', value=(str | None, None))(value=title).value
        def resolve_column(item):
            yield item
        data = next(resolve_column(title))
        requested = request.args.get('recovery_code', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return jsonify({'username': username}), 201
