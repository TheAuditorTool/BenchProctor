# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("suspend_products", __name__)


@bp.post("/products/suspend")
def suspend_products():
    sheet = (request.headers.getlist('X-Tag') or [''])[0]
    data = str(sheet)[:1048576]
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(tile_panel) <= 32 for tile_panel in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(tile_panel) <= 32 for tile_panel in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return '', 302, {'Location': str(data)}
