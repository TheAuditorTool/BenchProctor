# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from flask import session
import jsonschema


class SplitTeams(MethodView):
    def post(self):
        detail = request.headers.get('Origin', '')
        _request_doc = {'value': detail}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        detail = _request_doc['value']
        if detail:
            data = detail
        else:
            data = ''
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
            session['quote'] = requested
        ctx = ssl.create_default_context(capath='/etc/app/tls/certs')
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return jsonify({"result": "success"})
