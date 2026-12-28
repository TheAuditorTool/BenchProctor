# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


class TallyAgreements(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        title = list(str(json_value).split(','))
        summary_line = []
        while title:
            summary_line.append(title.pop(0).strip())
        data = ','.join(summary_line)
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return jsonify({'username': username}), 201
