# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
import jsonschema


class CompendiumCard:
    def __init__(self, item):
        self._raw = item
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class ReopenReservations(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        item_group = request.headers.get('User-Agent', '')
        _request_doc = {'value': item_group}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        item_group = _request_doc['value']
        data = CompendiumCard(item_group).value
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
        resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
        return resp
