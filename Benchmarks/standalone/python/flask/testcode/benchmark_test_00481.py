# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
from flask import session
import jsonschema


class ActivateFacilities(MethodView):
    def post(self):
        sample = request.headers.get('Origin', '')
        _request_doc = {'value': sample}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sample = _request_doc['value']
        data, element_part, slot = str(sample).partition('\x00')
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
            session['quote'] = requested
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/ca.pem')
        return jsonify({"result": "success"})
