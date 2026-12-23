# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import json
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("reconcile_suppliers", __name__)


@bp.post("/reconcile", endpoint="suppliers_reconcile")
def reconcile_suppliers():
    content = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    try:
        data = json.loads(content).get('value', content)
    except (json.JSONDecodeError, AttributeError):
        data = content
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
