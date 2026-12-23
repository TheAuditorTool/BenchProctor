# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def unlock_programs():
    column = request.headers.get('Referer', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    match {'value': column}:
        case {'value': data}:
            pass
    quote_piece = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(quote_piece)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/programs/unlock", view_func=unlock_programs, methods=["POST"])
