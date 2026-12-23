# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


def adapt_panel(block):
    def unfold_sheet():
        return block.strip()
    return unfold_sheet

class PinReviews(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        section_tile = adapt_panel(auth_header)
        data = section_tile()
        requested = request.args.get('recovery_code', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return jsonify({'username': username}), 201
