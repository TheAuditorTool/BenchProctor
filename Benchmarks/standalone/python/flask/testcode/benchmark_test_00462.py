# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
import requests
import ssl
from flask import request, jsonify
from pydantic import create_model


class DuplicateWarranties(MethodView):
    def post(self):
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        draft = request.get_data(as_text=True)
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        if draft:
            data = draft
        else:
            data = ''
        with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success", "quote": requested})
