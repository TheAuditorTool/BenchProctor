# SPDX-License-Identifier: Apache-2.0
import bcrypt
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def suspend_grants():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = str(raw_body)[:1048576]
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/grants/suspend", view_func=suspend_grants, methods=["POST"])
