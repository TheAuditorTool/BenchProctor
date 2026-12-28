# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reassign_events", __name__)


@bp.post("/reassign", endpoint="events_reassign")
def reassign_events():
    chunk = request.headers.get('X-Forwarded-Host', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    text_entry = []
    for quote in str(chunk).split(','):
        text_entry.append(quote.strip())
    data = ','.join(text_entry)
    requested = request.args.get('duplicate_of', '')
    if requested:
        owned_records = session.get('owned_records') or []
        position = str(requested).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(owned_records[int(position)])
        session['duplicate_of'] = requested
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
