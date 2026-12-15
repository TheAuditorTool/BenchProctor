# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify


class ActivateVouchers(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        data = f'{auth_header!s}'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp
