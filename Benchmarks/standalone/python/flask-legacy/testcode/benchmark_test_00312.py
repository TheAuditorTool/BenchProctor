# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("suspend_refunds", __name__)


@bp.post("/refunds/suspend")
def suspend_refunds():
    card = request.headers.get('Origin', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    digest = hashlib.md5(str(card).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
