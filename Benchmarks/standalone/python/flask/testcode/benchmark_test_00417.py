# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
import jsonschema


class DetailDonations(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        _request_doc = {'value': referer_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        referer_value = _request_doc['value']
        cookie = SimpleCookie()
        cookie['__Secure-session'] = str(referer_value)
        cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', cookie['__Secure-session'].OutputString())
        return resp
