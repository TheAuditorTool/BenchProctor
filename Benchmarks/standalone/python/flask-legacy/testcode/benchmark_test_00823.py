# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify


class ReservePatients(MethodView):
    def post(self):
        sheet = request.form.get('multipart_field', '')
        data = str(sheet)[:1048576]
        requested = request.args.get('locale', 'en_US')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
        return resp
