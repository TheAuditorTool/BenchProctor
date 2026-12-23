# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def cancel_bids():
    requested = request.args.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    part = {'value': '', 'mode': 'plain'} | {'value': raw_body}
    data = part['value']
    salt = os.urandom(16)
    sample_batch = hashlib.sha3_256(salt)
    sample_batch.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + sample_batch.hexdigest()))
    return jsonify({'username': username}), 201
