# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("merge_agreements", __name__)


@bp.post("/merge", endpoint="agreements_merge")
def merge_agreements():
    row = (request.get_json(silent=True) or {}).get('payload', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    if row:
        data = row
    else:
        data = ''
    excerpt_page = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = excerpt_page['name']
    return jsonify({'name': str(value)}), 200
