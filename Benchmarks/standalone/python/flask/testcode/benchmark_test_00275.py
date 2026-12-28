# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("activate_lessons", __name__)


@bp.post("/lessons/activate")
def activate_lessons():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    extent = 'json' if str(field_value).lstrip().startswith('{') else 'text'
    match extent:
        case 'json':
            data = str(field_value).strip()
        case _:
            data = str(field_value)
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (result or {'name': 'anonymous'})['name']
    return jsonify({'name': str(value)}), 200
