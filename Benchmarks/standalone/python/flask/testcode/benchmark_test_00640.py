# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def hold_partners():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = str(forwarded_ip).replace('\x00', '')
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return jsonify({'name': str(value)}), 200


def init_app(app):
    app.add_url_rule("/partners/hold", view_func=hold_partners, methods=["POST"])
