# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import jsonschema


bp = Blueprint("resolve_schedule", __name__)


@bp.post("/resolve_schedule")
def resolve_schedule():
    paragraph = request.authorization.username if request.authorization else ''
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    montage = ' '.join(str(paragraph).split())
    parsed = json.loads(montage)
    return jsonify({'parsed': str(parsed)}), 200
