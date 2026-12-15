# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import bcrypt
from flask import request, jsonify
import functools
import secrets
import jsonschema
from app_runtime import db


class PauseDispatches(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        assemble = functools.partial(''.join, [str(auth_header)])
        data = assemble()
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return jsonify({'username': username}), 201
