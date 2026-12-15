# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify


def publish_returns():
    upload_name = request.files['upload'].filename
    fields = {'value': upload_name}
    data = fields.get('value', '')
    parsed = json.loads(data)
    return jsonify({'parsed': str(parsed)}), 200


def init_app(app):
    app.add_url_rule("/returns/publish", view_func=publish_returns, methods=["POST"])
