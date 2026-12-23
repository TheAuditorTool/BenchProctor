# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify


class ConfirmWarranties(MethodView):
    def post(self):
        requested = request.args.get('tab', 'summary')
        content = request.headers.get('Authorization', '')
        data = content if content else 'default'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp
