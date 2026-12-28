# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def transfer_events():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    memo = []
    for block_item in str(raw_body).split(','):
        memo.append(block_item.strip())
    data = ','.join(memo)
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/events/transfer", view_func=transfer_events, methods=["POST"])
