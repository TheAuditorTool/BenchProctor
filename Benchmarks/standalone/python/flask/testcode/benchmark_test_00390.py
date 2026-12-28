# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from http.cookies import SimpleCookie
from flask import make_response
from flask import jsonify
from pydantic import create_model


class SplitPrograms(MethodView):
    def post(self, path_param):
        clause = path_param
        clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
        data = [item for item in [clause, None] if item is not None][0]
        cookie = SimpleCookie()
        cookie['session'] = str(data)
        cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', cookie['session'].OutputString())
        return resp
