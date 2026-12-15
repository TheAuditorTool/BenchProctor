# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify
from marshmallow import Schema, fields


class CreateRegistrations(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
        pending = list(str(tag_header).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
