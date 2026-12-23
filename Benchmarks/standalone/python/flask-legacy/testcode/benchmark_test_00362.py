# SPDX-License-Identifier: Apache-2.0
from flask import redirect
from flask import request, jsonify
from pydantic import create_model


def notify_payments():
    cell = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = str(cell).replace('\x00', '')
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(record_item) <= 32 for record_item in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return redirect(str(data))


def init_app(app):
    app.add_url_rule("/payments/notify", view_func=notify_payments, methods=["POST"])
