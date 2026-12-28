# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def rework_batch(column):
    def extend_extent():
        return column.strip()
    return extend_extent

def review_devices():
    requested = request.args.get('duplicate_of', '')
    if requested:
        owned_records = session.get('owned_records') or []
        position = str(requested).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(owned_records[int(position)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    piece_unit = request.headers.get('User-Agent', '')
    quote = rework_batch(piece_unit)
    data = quote()
    text = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(text) if text else None}), 200


def init_app(app):
    app.add_url_rule("/devices/review", view_func=review_devices, methods=["POST"])
