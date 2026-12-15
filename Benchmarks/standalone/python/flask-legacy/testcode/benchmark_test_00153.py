# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


class CancelArticles(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        data = [item for item in [upload_name, None] if item is not None][0]
        morsel = Morsel()
        morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', morsel.OutputString())
        return resp
