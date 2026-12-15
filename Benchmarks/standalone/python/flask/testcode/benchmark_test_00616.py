# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("close_invoices", __name__)


@bp.post("/invoices/close")
def close_invoices():
    header_value = request.headers.get('X-Custom-Header', '')
    def values(item):
        yield item
    data = next(values(header_value))
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
