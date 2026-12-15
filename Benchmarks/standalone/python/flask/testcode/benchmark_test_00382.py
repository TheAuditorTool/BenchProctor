# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


class PauseFulfillments(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        fields = {'value': json_value}
        data = fields.get('value', '')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        return resp
