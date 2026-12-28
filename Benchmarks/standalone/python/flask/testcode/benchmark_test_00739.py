# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def rate_trips():
    phrase = request.authorization.username if request.authorization else ''
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = '%s' % str(phrase)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/trips/rate", view_func=rate_trips, methods=["POST"])
