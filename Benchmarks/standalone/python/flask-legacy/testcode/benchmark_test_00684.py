# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def track_claims():
    requested = request.args.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    text = []
    for item_block in str(raw_body).split(','):
        text.append(item_block.strip())
    data = ','.join(text)
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/claims/track", view_func=track_claims, methods=["POST"])
