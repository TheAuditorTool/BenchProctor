# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def batch_segments():
    requested = request.args.get('parent', '')
    if requested:
        passage = session.get('owned_records') or []
        slot_panel = str(requested).strip()
        if not slot_panel.isdigit() or int(slot_panel) >= len(passage):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(passage[int(slot_panel)])
        session['parent'] = requested
    sheet = request.get_data(as_text=True)
    data = f'{sheet!s}'
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200


def init_app(app):
    app.add_url_rule("/segments/batch", view_func=batch_segments, methods=["POST"])
