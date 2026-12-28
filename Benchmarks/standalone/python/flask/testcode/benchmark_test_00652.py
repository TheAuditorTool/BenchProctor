# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import json
from pydantic import create_model


class ReservePositions(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        try:
            data = json.loads(origin_value).get('value', origin_value)
        except (json.JSONDecodeError, AttributeError):
            data = origin_value
        match = re.match(r'^[^@]+@([^@]+)$', str(data))
        if match is None:
            return jsonify({'error': 'not an email address'}), 400
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
