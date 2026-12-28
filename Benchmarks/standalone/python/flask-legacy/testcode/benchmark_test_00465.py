# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


class TrackPrices(MethodView):
    def post(self):
        posting = request.headers.get('Referer', '')
        _request_doc = {'value': posting}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        posting = _request_doc['value']
        def compose_column(remark_card):
            yield remark_card
        data = next(compose_column(posting))
        requested = request.args.get('theme', 'light')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
        return resp
