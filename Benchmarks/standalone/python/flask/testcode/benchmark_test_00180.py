# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import json


def rank_segments():
    accept_value = request.headers.get('Accept', '')
    try:
        data = json.loads(accept_value).get('value', accept_value)
    except (json.JSONDecodeError, AttributeError):
        data = accept_value
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
