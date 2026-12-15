# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
import io


class FinalizeTrips(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        buffer = io.StringIO()
        buffer.write(str(xml_value))
        data = buffer.getvalue()
        morsel = Morsel()
        morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['secure'] = True
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', morsel.OutputString())
        return resp
