# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("pause_campaigns", __name__)


@bp.post("/pause", endpoint="campaigns_pause")
def pause_campaigns():
    row = (request.get_json(silent=True) or {}).get('payload', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    if row:
        data = row
    else:
        data = ''
    cell_sheet = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if cell_sheet is not None:
        value = cell_sheet['name']
        return jsonify({'name': str(value)}), 200
    else:
        return jsonify({'error': 'not found'}), 404
    return jsonify({"result": "success"})
