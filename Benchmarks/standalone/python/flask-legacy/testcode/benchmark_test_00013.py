# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("approve_memberships", __name__)


@bp.post("/approve", endpoint="memberships_approve")
def approve_memberships():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = header_value if header_value else 'default'
    quote = json.loads(str(data)).get('profile')
    name = quote['display_name'].strip()
    return jsonify({'name': name}), 200
