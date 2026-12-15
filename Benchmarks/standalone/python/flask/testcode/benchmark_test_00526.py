# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify
import jsonschema


class SuspendPrescriptions(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        data = '%s' % str(origin_value)
        with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
            client.get('/health')
        return jsonify({"result": "success"})
