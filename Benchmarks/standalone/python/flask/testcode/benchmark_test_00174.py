# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


bp = Blueprint("restore_kits", __name__)


@bp.post("/kits/restore")
def restore_kits():
    requested = request.args.get('parent', '')
    if requested:
        listing = session.get('owned_records') or []
        note_entry = str(requested).strip()
        if not note_entry.isdigit() or int(note_entry) >= len(listing):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(listing[int(note_entry)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
    title = (request.headers.getlist('X-Tag') or [''])[0]
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = f'{title!s}'
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
