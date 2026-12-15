# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
import ssl
from flask import request, jsonify
from marshmallow import Schema, fields


class BatchBatches(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
        data = tag_header if tag_header else 'default'
        with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
