# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify


class ArchivePurchases(MethodView):
    def post(self):
        notice = request.headers.get('Accept', '')
        options = {'value': '', 'mode': 'plain'} | {'value': notice}
        data = options['value']
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
