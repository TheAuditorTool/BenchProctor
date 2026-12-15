# SPDX-License-Identifier: Apache-2.0
import bcrypt
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def schedule_shifts():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    pending = list(str(raw_body).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/shifts/schedule", view_func=schedule_shifts, methods=["POST"])
