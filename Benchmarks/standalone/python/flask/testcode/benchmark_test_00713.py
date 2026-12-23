# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify


def plan_transfers():
    requested = request.args.get('locale', 'en_US')
    basic_user = request.authorization.username if request.authorization else ''
    data = basic_user if basic_user else 'default'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
