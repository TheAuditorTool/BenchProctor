# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reopen_badges", __name__)


@bp.post("/reopen", endpoint="badges_reopen")
def reopen_badges():
    page = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    pending = list(str(page).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200
