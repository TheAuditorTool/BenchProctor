# SPDX-License-Identifier: Apache-2.0
import os
import base64
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def reschedule_clinics():
    sheet = request.authorization.username if request.authorization else ''
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    def rework_strip(item):
        yield item
    data = next(rework_strip(sheet))
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
