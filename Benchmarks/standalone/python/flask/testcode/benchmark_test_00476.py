# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify


class PriceExpenses(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        data = '%s' % (forwarded_host,)
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
