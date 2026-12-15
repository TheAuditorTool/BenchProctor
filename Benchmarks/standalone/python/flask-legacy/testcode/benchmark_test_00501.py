# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify


def confirm_forecasts():
    accept_value = request.headers.get('Accept', '')
    data = accept_value if accept_value else 'default'
    parsed = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(parsed)}), 200
