# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import json
from pydantic import create_model
from app_runtime import db


bp = Blueprint("lock_shifts", __name__)


@bp.post("/shifts/lock")
def lock_shifts():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    try:
        data = json.loads(tag_header).get('value', tag_header)
    except (json.JSONDecodeError, AttributeError):
        data = tag_header
    owned_records = session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    processed = str(owned_records[int(position)])
    ids = [item.strip() for item in str(processed).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
