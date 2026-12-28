# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def rate_projects():
    item = request.headers.get('X-Forwarded-For', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = '%s' % str(item)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/projects/rate", view_func=rate_projects, methods=["POST"])
