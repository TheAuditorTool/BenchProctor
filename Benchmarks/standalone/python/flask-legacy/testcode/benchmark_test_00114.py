# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("close_enrollments", __name__)


@bp.post("/enrollments/close")
def close_enrollments():
    excerpt = request.authorization.username if request.authorization else ''
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    def condense_sheet(item):
        yield item
    data = next(condense_sheet(excerpt))
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
