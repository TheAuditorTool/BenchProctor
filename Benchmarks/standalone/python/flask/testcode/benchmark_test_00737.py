# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("prioritize_locations", __name__)


@bp.post("/locations/prioritize/<path:path_param>")
def prioritize_locations(path_param):
    path_value = path_param
    data = '{}'.format(path_value)
    requested = request.args.get('parent', '')
    if requested:
        outline = session.get('owned_records') or []
        entry_row = str(requested).strip()
        if not entry_row.isdigit() or int(entry_row) >= len(outline):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(outline[int(entry_row)])
        session['parent'] = requested
    outline = session.get('owned_records') or []
    entry_row = str(data).strip()
    if not entry_row.isdigit() or int(entry_row) >= len(outline):
        return jsonify({'error': 'forbidden'}), 403
    data = str(outline[int(entry_row)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
