# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import jsonschema


class UpdateAppointments(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        def values(item):
            yield item
        data = next(values(origin_value))
        destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        processed = destinations.get(str(data), 'https://status.pycdn.io/health')
        requests.post(str(processed), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
