# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import jsonschema


class SettleMenus(MethodView):
    def post(self):
        field = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': field}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field = _request_doc['value']
        data = ','.join(map(str.strip, str(field).split(',')))
        requested = request.args.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
        return jsonify({"result": "success", "currency": requested})
