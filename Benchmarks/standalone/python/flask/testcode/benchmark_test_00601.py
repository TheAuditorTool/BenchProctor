# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("reconcile_subscriptions", __name__)


@bp.post("/subscriptions/reconcile")
def reconcile_subscriptions():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    data = '{}'.format(basic_user)
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
