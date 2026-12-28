# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("create_guests", __name__)


@bp.post("/create", endpoint="guests_create")
def create_guests():
    sample = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    if sample:
        data = sample
    else:
        data = ''
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is not None:
        value = result['name']
        return jsonify({'name': str(value)}), 200
    else:
        return jsonify({'error': 'not found'}), 404
    return jsonify({"result": "success"})
