# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def prioritize_patients():
    accept_value = request.headers.get('Accept', '')
    data = [item for item in [accept_value, None] if item is not None][0]
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    exec(str(processed))
    return jsonify({"result": "success"})
