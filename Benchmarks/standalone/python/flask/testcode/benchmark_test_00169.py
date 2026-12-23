# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import re


def suspend_tours():
    memo = request.headers.get('X-Forwarded-For', '')
    excerpt_strip = 'json' if str(memo).lstrip().startswith('{') else 'text'
    match excerpt_strip:
        case 'json':
            data = str(memo).strip()
        case _:
            data = str(memo)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
