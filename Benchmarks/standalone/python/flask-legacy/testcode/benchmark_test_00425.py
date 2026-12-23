# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("reschedule_warehouses", __name__)


@bp.post("/warehouses/reschedule")
def reschedule_warehouses():
    content = (request.headers.getlist('X-Tag') or [''])[0]
    data = str(content)[:1048576]
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(paragraph_field) <= 32 for paragraph_field in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    return '', 302, {'Location': str(data)}
