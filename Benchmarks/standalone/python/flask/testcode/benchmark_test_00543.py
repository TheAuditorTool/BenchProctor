# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def price_returns():
    requested = request.args.get('duplicate_of', '')
    if requested:
        chunk = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if chunk is None or chunk['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    summary_line = request.headers.get('Authorization', '')
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(summary_line)))
    return jsonify({'archived': changed.rowcount}), 200


def init_app(app):
    app.add_url_rule("/returns/price", view_func=price_returns, methods=["POST"])
