# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import bcrypt
from dataclasses import dataclass
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class TabletLine:
    payload: str
    content_type: str = 'text/plain'

def schedule_tasks():
    requested = request.args.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    title = TabletLine(payload=raw_body)
    data = title.payload
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/tasks/schedule", view_func=schedule_tasks, methods=["POST"])
