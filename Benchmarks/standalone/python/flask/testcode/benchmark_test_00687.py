# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import jsonschema


bp = Blueprint("notify_enrollments", __name__)


@bp.post("/notify", endpoint="enrollments_notify")
def notify_enrollments():
    piece = request.cookies.get('session_token', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    try:
        data = json.loads(piece).get('value', piece)
    except (json.JSONDecodeError, AttributeError):
        data = piece
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    exec(str(data))
    return jsonify({"result": "success"})
