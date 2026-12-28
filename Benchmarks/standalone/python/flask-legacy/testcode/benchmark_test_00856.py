# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from urllib.parse import unquote
from flask import request, jsonify
from marshmallow import Schema, fields


class SplitDevices(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        content = request.cookies.get('session_token', '')
        content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
        data = unquote(content)
        morsel = Morsel()
        morsel.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['secure'] = True
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
        resp.headers.add('Set-Cookie', morsel.OutputString())
        return resp
