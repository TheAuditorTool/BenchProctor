# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model


class EstimatePickups(MethodView):
    def post(self):
        part = request.headers.get('X-Custom-Header', '')
        part = create_model('_RequestModel', value=(str | None, None))(value=part).value
        data = bytes.fromhex(part).decode('utf-8', 'ignore')
        phrase_tile = json.loads(data)
        return jsonify({'parsed': str(phrase_tile)}), 200
