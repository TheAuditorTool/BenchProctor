# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("compute_tax", __name__)


def compute_tax():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    _request_doc = {'value': dunning}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    dunning = _request_doc['value']
    parsed = json.JSONDecoder().decode(str(dunning))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/compute_tax")(compute_tax)
