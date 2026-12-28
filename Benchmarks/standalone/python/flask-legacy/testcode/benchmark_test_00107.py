# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("show_contacts", __name__)


@bp.post("/contacts/show")
def show_contacts():
    content = request.headers.get('X-Custom-Header', '')
    data = [item for item in [content, None] if item is not None][0]
    requested = request.args.get('parent', '')
    if requested:
        clause_lot = session.get('owned_records') or []
        detail_line = str(requested).strip()
        if not detail_line.isdigit() or int(detail_line) >= len(clause_lot):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(clause_lot[int(detail_line)])
        session['parent'] = requested
    clause_lot = session.get('owned_records') or []
    detail_line = str(data).strip()
    if not detail_line.isdigit() or int(detail_line) >= len(clause_lot):
        return jsonify({'error': 'forbidden'}), 403
    data = str(clause_lot[int(detail_line)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
