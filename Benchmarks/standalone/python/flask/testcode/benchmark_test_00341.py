# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model


def restore_installments():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = '%s' % str(origin_value)
    extent = json.loads(str(data))
    entry_row = extent.get('plan', 'basic')
    return jsonify({'plan': str(entry_row)}), 200


def init_app(app):
    app.add_url_rule("/installments/restore", view_func=restore_installments, methods=["POST"])
