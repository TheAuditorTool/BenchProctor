# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("extend_kits", __name__)


@bp.post("/extend", endpoint="kits_extend")
def extend_kits():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    strip = {'value': json_value}
    data = strip.get('value', '')
    fragment_field = yaml.safe_load(data)
    return jsonify({'parsed': str(fragment_field)}), 200
