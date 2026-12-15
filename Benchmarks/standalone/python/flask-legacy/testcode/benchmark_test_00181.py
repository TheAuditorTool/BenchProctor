# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
import jsonschema


def transfer_guests():
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(cookie_value)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/guests/transfer", view_func=transfer_guests, methods=["POST"])
