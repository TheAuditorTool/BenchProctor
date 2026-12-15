# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def update_jobs():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(cookie_value)
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is not None:
        value = result['name']
        return jsonify({'name': str(value)}), 200
    else:
        return jsonify({'error': 'not found'}), 404
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/jobs/update", view_func=update_jobs, methods=["POST"])
