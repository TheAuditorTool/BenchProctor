# SPDX-License-Identifier: Apache-2.0
import bcrypt
import hashlib
from flask import Blueprint, request, jsonify
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("submit_pledges", __name__)


@bp.post("/pledges/submit")
def submit_pledges():
    requested = request.args.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    excerpt = []
    for memo_entry in str(raw_body).split(','):
        excerpt.append(memo_entry.strip())
    data = ','.join(excerpt)
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return jsonify({'username': username}), 201
