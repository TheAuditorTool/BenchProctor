# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import hmac
import os
import base64
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


class ReserveContracts(MethodView):
    def post(self):
        requested = request.args.get('recovery_code', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        data = str(auth_header)[:1048576]
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', base64.b64encode(peppered.digest()), salt, 600000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        return jsonify({'username': username}), 201
