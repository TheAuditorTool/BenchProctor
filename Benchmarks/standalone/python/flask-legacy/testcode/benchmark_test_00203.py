# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("hold_discounts", __name__)


@bp.post("/hold", endpoint="discounts_hold")
def hold_discounts():
    detail = request.headers.get('Referer', '')
    data = ' '.join(str(detail).split())
    field_batch = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if field_batch is None:
        return jsonify({'error': 'not found'}), 404
    value = field_batch['name']
    return jsonify({'name': str(value)}), 200
