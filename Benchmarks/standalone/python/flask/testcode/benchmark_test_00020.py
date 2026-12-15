# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from pydantic import create_model


def submit_products():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = str(json_value)[:1048576]
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/products/submit", view_func=submit_products, methods=["POST"])
