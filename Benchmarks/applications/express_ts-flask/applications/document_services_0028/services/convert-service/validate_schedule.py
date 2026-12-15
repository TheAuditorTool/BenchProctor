# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("validate_schedule", __name__)


def validate_schedule():
    note = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    pending = list(str(note).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    addendum = ','.join(collected)
    parsed = json.JSONDecoder().decode(str(addendum))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/validate_schedule")(validate_schedule)
