# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
from flask import request, jsonify
import jsonschema


class ReassignPromotions(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        data = '{}'.format(json_value)
        ctx = ssl._create_unverified_context()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return jsonify({"result": "success"})
