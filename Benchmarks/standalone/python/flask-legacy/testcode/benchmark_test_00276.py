# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
import jsonschema


class NotifyReviews(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        _request_doc = {'value': referer_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        referer_value = _request_doc['value']
        options = {'value': '', 'mode': 'plain'} | {'value': referer_value}
        data = options['value']
        cookie = SimpleCookie()
        cookie['__Host-session'] = str(data)
        cookie['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', cookie['__Host-session'].OutputString())
        return resp
