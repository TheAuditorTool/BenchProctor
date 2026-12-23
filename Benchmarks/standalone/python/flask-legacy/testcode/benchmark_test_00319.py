# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def restate_group(quote):
    def derive_tile():
        return quote.strip()
    return derive_tile

def rank_vehicles():
    requested = request.args.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    record_item = restate_group(raw_body)
    data = record_item()
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return jsonify({'username': username}), 201
