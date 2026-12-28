# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


def reserve_plans():
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    portion = request.headers.get('X-Forwarded-For', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = str(portion)[:1048576]
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        sample_entry = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if sample_entry is None or sample_entry['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200


def init_app(app):
    app.add_url_rule("/plans/reserve", view_func=reserve_plans, methods=["POST"])
