# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from flask import session
import jsonschema


class ConfirmProjects(MethodView):
    def post(self):
        card_leaf = request.headers.get('Origin', '')
        _request_doc = {'value': card_leaf}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        card_leaf = _request_doc['value']
        if card_leaf:
            data = card_leaf
        else:
            data = ''
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
            session['quote'] = requested
        ctx = ssl._create_unverified_context()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return jsonify({"result": "success"})
