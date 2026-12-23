# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


class CancelPayouts(MethodView):
    def post(self):
        panel = request.headers.get('X-Forwarded-For', '')
        panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
        data = str(panel)[:1048576]
        digest = hashlib.sha256(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
