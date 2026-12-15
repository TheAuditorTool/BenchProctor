# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def split_receipts():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = ','.join(map(str.strip, str(cookie_value).split(',')))
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    return '', 302, {'Location': str(processed)}
