# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import io
from pydantic import create_model
from app_runtime import db


def duplicate_vouchers():
    requested = request.args.get('parent', '')
    if requested:
        sentence = session.get('owned_records') or []
        draft_entry = str(requested).strip()
        if not draft_entry.isdigit() or int(draft_entry) >= len(sentence):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(sentence[int(draft_entry)])
        session['parent'] = requested
    passage = (request.headers.getlist('X-Tag') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    item = io.StringIO()
    item.write(str(passage))
    data = item.getvalue()
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/vouchers/duplicate", view_func=duplicate_vouchers, methods=["POST"])
