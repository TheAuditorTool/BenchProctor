# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import urllib.parse
from marshmallow import Schema, fields


class TallyRefunds(MethodView):
    def post(self):
        segment = request.cookies.get('session_token', '')
        segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
        data = str(segment).replace('\x00', '')
        requested = request.args.get('locale', 'en_US')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
        return resp
