# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def price_memberships():
    passage = request.headers.get('Referer', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    token = '%032x' % secrets.randbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
