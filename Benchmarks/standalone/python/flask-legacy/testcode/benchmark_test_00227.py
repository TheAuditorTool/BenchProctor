# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import hmac
import bcrypt
import base64
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


class MergeChannels(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        options = {'value': '', 'mode': 'plain'} | {'value': raw_body}
        data = options['value']
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        password_hash = bcrypt.hashpw(base64.b64encode(peppered.digest()), bcrypt.gensalt(rounds=12))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return jsonify({'username': username}), 201
