# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def create_claims():
    user_id = request.args.get('id', '')
    _request_value.set(user_id)
    data = _request_value.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    eval(str(processed))
    return jsonify({"result": "success"})
