# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
from pydantic import create_model


class PinCustomers(MethodView):
    def post(self):
        outline = (request.get_json(silent=True) or {}).get('payload', '')
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        data = outline if outline else 'default'
        row_item = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        data = row_item.get(str(data), 'https://status.pycdn.io/health')
        requests.get(str(data), allow_redirects=False)
        return jsonify({"result": "success"})
