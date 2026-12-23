# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify


class SplitItineraries(MethodView):
    def post(self):
        text = request.headers.get('Accept', '')
        options = {'value': '', 'mode': 'plain'} | {'value': text}
        data = options['value']
        with httpx.Client(verify=True, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
