# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("plan_donations", __name__)


@bp.post("/donations/plan/<path:path_param>")
def plan_donations(path_param):
    requested = request.args.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['folder'] = requested
    path_value = path_param
    quote = session.get('owned_records') or []
    extent_leaf = str(path_value).strip()
    if not extent_leaf.isdigit() or int(extent_leaf) >= len(quote):
        return jsonify({'error': 'forbidden'}), 403
    path_value = str(quote[int(extent_leaf)])
    ids = [item.strip() for item in str(path_value).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
