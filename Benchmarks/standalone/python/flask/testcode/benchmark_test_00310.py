# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("prioritize_deposits", __name__)


@bp.post("/prioritize", endpoint="deposits_prioritize")
def prioritize_deposits():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = '%s' % (header_value,)
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
