# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def notify_prescriptions():
    listing = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    data = '%s' % (listing,)
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
