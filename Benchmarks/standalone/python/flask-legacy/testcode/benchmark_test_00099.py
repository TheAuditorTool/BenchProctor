# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def duplicate_credits():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    match {'value': basic_user}:
        case {'value': data}:
            pass
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/credits/duplicate", view_func=duplicate_credits, methods=["POST"])
