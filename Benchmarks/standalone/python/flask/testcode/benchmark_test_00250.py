# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import bcrypt
from dataclasses import dataclass
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class TabletLeaf:
    payload: str
    content_type: str = 'text/plain'

class RankGuests(MethodView):
    def post(self):
        requested = request.args.get('backup_phrase', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        raw_body = request.get_data(as_text=True)
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        notice = TabletLeaf(payload=raw_body)
        data = notice.payload
        salt = os.urandom(16)
        derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
        return jsonify({'username': username}), 201
