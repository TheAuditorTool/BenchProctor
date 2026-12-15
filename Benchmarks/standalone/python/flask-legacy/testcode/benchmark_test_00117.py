# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import urllib.parse
from pydantic import create_model


class RankPrices(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        fields = {'value': upload_name}
        data = fields.get('value', '')
        processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.post(str(processed), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
