# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


def close_forecasts():
    summary = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = '%s' % (summary,)
    requested = request.args.get('visibility', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['visibility'] = requested
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/forecasts/close", view_func=close_forecasts, methods=["POST"])
