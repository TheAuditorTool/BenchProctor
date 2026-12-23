# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


class ReviewSegments(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        pending = list(str(auth_header).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        requested = request.args.get('recovery_code', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
        return jsonify({'username': username}), 201
