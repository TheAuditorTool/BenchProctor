# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
import jsonschema


class RankLocations(MethodView):
    def post(self):
        requested = request.args.get('channel', 'stable')
        note = request.headers.get('Origin', '')
        _request_doc = {'value': note}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        note = _request_doc['value']
        data = '%s' % (note,)
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
        resp.headers.add('Set-Cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
        return resp
