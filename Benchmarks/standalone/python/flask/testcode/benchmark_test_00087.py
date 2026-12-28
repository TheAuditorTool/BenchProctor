# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model


def settle_tasks():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def adapt_lot(value):
        return value.strip()
    data = adapt_lot(upload_name)
    slot = json.loads(str(data))
    if slot is None:
        return jsonify({'error': 'no settings'}), 400
    quote_part = slot.get('plan', 'basic')
    return jsonify({'plan': str(quote_part)}), 200


def init_app(app):
    app.add_url_rule("/tasks/settle", view_func=settle_tasks, methods=["POST"])
