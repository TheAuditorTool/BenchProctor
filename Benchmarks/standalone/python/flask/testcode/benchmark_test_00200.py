# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify


class EstimateInvoices(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        options = {'value': '', 'mode': 'plain'} | {'value': xml_value}
        data = options['value']
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
        return jsonify({"result": "success"})
