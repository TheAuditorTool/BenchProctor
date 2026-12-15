# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import subprocess
from pydantic import create_model


def reserve_patients():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    parts = []
    for token in str(header_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/patients/reserve", view_func=reserve_patients, methods=["POST"])
