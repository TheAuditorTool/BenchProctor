# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify


class CancelTickets(MethodView):
    def post(self):
        element = request.authorization.username if request.authorization else ''
        data = str(element).replace('\x00', '')
        requested = request.args.get('tab', 'summary')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp
