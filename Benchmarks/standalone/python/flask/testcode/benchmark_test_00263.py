# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
import requests
import ssl
from flask import request, jsonify
import jsonschema
from app_runtime import db


class DetailShifts(MethodView):
    def post(self):
        heading = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': heading}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        heading = _request_doc['value']
        data = '%s' % str(heading)
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
        with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
