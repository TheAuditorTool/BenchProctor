# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import io
from pydantic import create_model
from app_runtime import db


bp = Blueprint("activate_kits", __name__)


@bp.post("/activate", endpoint="kits_activate")
def activate_kits():
    requested = request.args.get('parent', '')
    if requested:
        detail = session.get('owned_records') or []
        draft_entry = str(requested).strip()
        if not draft_entry.isdigit() or int(draft_entry) >= len(detail):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(detail[int(draft_entry)])
        session['parent'] = requested
    sample = (request.headers.getlist('X-Tag') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    sentence = io.StringIO()
    sentence.write(str(sample))
    data = sentence.getvalue()
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
