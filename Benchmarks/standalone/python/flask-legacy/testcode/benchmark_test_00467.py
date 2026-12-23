# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model


class SettleClaims(MethodView):
    def post(self):
        topic = request.headers.get('Origin', '')
        topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
        tile_sheet = {'value': '', 'mode': 'plain'} | {'value': topic}
        data = tile_sheet['value']
        settings = json.loads(str(data))
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
