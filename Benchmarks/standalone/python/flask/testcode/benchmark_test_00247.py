# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("merge_appointments", __name__)


@bp.post("/appointments/merge")
def merge_appointments():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    try:
        data = json.loads(accept_value).get('value', accept_value)
    except (json.JSONDecodeError, AttributeError):
        data = accept_value
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return jsonify({'name': str(value)}), 200
