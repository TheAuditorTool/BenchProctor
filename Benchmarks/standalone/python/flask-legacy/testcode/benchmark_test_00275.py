# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify


class SplitUnits(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        parts = str(tag_header).split(',')
        data = ' '.join(parts)
        cookie = SimpleCookie()
        cookie['session'] = str(data)
        cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', cookie['session'].OutputString())
        return resp
