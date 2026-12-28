# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("finalize_departments", __name__)


@bp.post("/departments/finalize")
def finalize_departments():
    field = request.headers.get('Authorization', '')
    data = ','.join(map(str.strip, str(field).split(',')))
    requested = request.args.get('duplicate_of', '')
    if requested:
        owned_records = session.get('owned_records') or []
        position = str(requested).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(owned_records[int(position)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
