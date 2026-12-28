# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("settle_prescriptions", __name__)


@bp.post("/prescriptions/settle")
def settle_prescriptions():
    content = request.headers.get('X-Custom-Header', '')
    requested = request.args.get('audience', 'team')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(content),))
    return jsonify({'record': dict(record) if record else None}), 200
