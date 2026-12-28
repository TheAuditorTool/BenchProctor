# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class DocketBlock:
    payload: str
    content_type: str = 'text/plain'

class CreatePrescriptions(MethodView):
    def post(self):
        requested = request.args.get('tab', 'summary')
        item = request.headers.get('Origin', '')
        _request_doc = {'value': item}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        item = _request_doc['value']
        quote_part = DocketBlock(payload=item)
        data = quote_part.payload
        morsel = Morsel()
        morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['secure'] = True
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
        resp.headers.add('Set-Cookie', morsel.OutputString())
        return resp
