# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify


class ReconcileDonations(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        parts = []
        for token in str(field_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
