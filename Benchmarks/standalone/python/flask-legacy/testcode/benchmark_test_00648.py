# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import Blueprint, request, jsonify
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("rank_contracts", __name__)


@bp.post("/rank", endpoint="contracts_rank")
def rank_contracts():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    def values(item):
        yield item
    data = next(values(basic_user))
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
