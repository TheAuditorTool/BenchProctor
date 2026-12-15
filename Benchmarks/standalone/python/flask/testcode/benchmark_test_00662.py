# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import jsonify
from pydantic import create_model


class ReviewWarranties(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
        data = '%s' % str(path_value)
        morsel = Morsel()
        morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', morsel.OutputString())
        return resp
