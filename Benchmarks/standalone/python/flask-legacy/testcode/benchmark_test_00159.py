# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify


class SplitBookings(MethodView):
    def post(self):
        note = request.headers.get('X-Forwarded-For', '')
        data = '%s' % str(note)
        requested = request.args.get('theme', 'light')
        cookie = SimpleCookie()
        cookie['session'] = str(data)
        cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp.headers.add('Set-Cookie', cookie['session'].OutputString())
        return resp
