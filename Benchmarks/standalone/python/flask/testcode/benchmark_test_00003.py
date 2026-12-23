# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model


class RescheduleLeases(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        data = ' '.join(str(raw_body).split())
        phrase = json.JSONDecoder().decode(str(data))
        return jsonify({'parsed': str(phrase)}), 200
