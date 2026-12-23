# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
import requests
import ssl
from flask import request, jsonify
from pydantic import create_model


class ReassignLeads(MethodView):
    def post(self):
        heading = request.get_data(as_text=True)
        heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
        clause_block = str(heading).split(',')
        data = ' '.join(clause_block)
        requested = request.args.get('base', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success", "base": requested})
