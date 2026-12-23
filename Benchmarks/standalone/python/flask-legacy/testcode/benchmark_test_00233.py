# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import urllib.parse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class TallyRewards(MethodView):
    def post(self):
        row = request.form.get('multipart_field', '')
        reader = make_reader(row)
        data = reader()
        requested = request.args.get('theme', 'light')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
        return resp
