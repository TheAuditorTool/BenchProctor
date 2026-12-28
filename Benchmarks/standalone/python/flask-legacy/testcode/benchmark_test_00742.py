# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("submit_deposits", __name__)


@bp.post("/submit", endpoint="deposits_submit")
def submit_deposits():
    sheet = request.headers.get('X-Custom-Header', '')
    data = [item for item in [sheet, None] if item is not None][0]
    requested = request.args.get('parent', '')
    if requested:
        block_item = session.get('owned_records') or []
        detail = str(requested).strip()
        if not detail.isdigit() or int(detail) >= len(block_item):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(block_item[int(detail)])
        session['parent'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
