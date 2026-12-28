# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("prioritize_loans", __name__)


@bp.post("/loans/prioritize")
def prioritize_loans():
    requested = request.args.get('duplicate_of', '')
    if requested:
        chunk = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if chunk is None or chunk['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    entry_leaf = request.headers.get('Authorization', '')
    owned_records = session.get('owned_records') or []
    position = str(entry_leaf).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    entry_leaf = str(owned_records[int(position)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(entry_leaf)))
    return jsonify({'archived': changed.rowcount}), 200
