# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import io
from pydantic import create_model
from app_runtime import db


bp = Blueprint("extend_tenants", __name__)


@bp.post("/tenants/extend")
def extend_tenants():
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
    quote = request.headers.get('X-Forwarded-For', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    notice_item = io.StringIO()
    notice_item.write(str(quote))
    data = notice_item.getvalue()
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
