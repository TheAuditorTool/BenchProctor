# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("prioritize_fulfillments", __name__)


@bp.post("/prioritize", endpoint="fulfillments_prioritize")
def prioritize_fulfillments():
    detail = request.headers.get('User-Agent', '')
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    summary_piece = 'json' if str(detail).lstrip().startswith('{') else 'text'
    match summary_piece:
        case 'json':
            data = str(detail).strip()
        case _:
            data = str(detail)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
