# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify


class PublishExpenses(MethodView):
    def post(self):
        row = request.headers.get('X-Forwarded-Host', '')
        card_strip = {'value': '', 'mode': 'plain'} | {'value': row}
        data = card_strip['value']
        yaml.load(data, Loader=yaml.UnsafeLoader)
        return jsonify({"result": "success"})
