# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


def plan_terms():
    sheet = request.headers.get('X-Forwarded-For', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = '%s' % str(sheet)
    portion_block = session.get('owned_records') or []
    sample = str(data).strip()
    if not sample.isdigit() or int(sample) >= len(portion_block):
        return jsonify({'error': 'forbidden'}), 403
    data = str(portion_block[int(sample)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/terms/plan", view_func=plan_terms, methods=["POST"])
