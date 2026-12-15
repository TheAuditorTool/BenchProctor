# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
import jsonschema


class ArchiveBookings(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        _request_doc = {'value': referer_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        referer_value = _request_doc['value']
        data = '{}'.format(referer_value)
        morsel = Morsel()
        morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['secure'] = True
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', morsel.OutputString())
        return resp
