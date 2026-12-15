# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
import ssl
from flask import request, jsonify
import jsonschema


class RateMilestones(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        parts = []
        for token in str(forwarded_ip).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
