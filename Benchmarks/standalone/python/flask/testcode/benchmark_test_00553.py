# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("merge_prices", __name__)


@bp.post("/prices/merge")
def merge_prices():
    requested = request.args.get('visibility', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('visibility=' + str(requested),))
    outline = request.args.get('id', '')
    title_leaf = []
    for text in str(outline).split(','):
        title_leaf.append(text.strip())
    data = ','.join(title_leaf)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
