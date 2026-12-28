# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
from app_runtime import db


@dataclass
class RegisterField:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("activate_drivers", __name__)


@bp.post("/activate", endpoint="drivers_activate")
def activate_drivers():
    column = request.headers.get('Accept', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    block_line = RegisterField(payload=column)
    data = block_line.payload
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
