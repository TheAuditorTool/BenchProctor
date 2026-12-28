# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import json
from marshmallow import Schema, fields


class PublishFacilities(MethodView):
    def post(self):
        snapshot = request.headers.get('User-Agent', '')
        snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
        data = ' '.join(str(snapshot).split())
        phrase_stack = json.loads(data)
        return jsonify({'parsed': str(phrase_stack)}), 200
