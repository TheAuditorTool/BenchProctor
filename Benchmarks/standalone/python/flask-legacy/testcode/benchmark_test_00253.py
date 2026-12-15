# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import requests
from marshmallow import Schema, fields


class RestoreInspections(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
        def normalize(value):
            return value.strip()
        data = normalize(header_value)
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return jsonify({"result": "success"})
