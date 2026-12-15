# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify


def summarize_credits():
    multipart_value = request.form.get('multipart_field', '')
    data = ','.join(map(str.strip, str(multipart_value).split(',')))
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
