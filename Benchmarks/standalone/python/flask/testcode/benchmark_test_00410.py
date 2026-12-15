# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("duplicate_warranties", __name__)


@bp.post("/duplicate", endpoint="warranties_duplicate")
def duplicate_warranties():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    try:
        data = json.loads(basic_user).get('value', basic_user)
    except (json.JSONDecodeError, AttributeError):
        data = basic_user
    parsed = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(parsed)}), 200
