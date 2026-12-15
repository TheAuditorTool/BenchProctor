# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import os
import secrets
import jsonschema
from app_runtime import db


def notify_devices():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = '{}'.format(auth_header)
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/devices/notify", view_func=notify_devices, methods=["POST"])
