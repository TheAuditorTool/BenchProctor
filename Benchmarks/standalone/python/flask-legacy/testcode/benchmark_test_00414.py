# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class ShowQuotes(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        reader = make_reader(multipart_value)
        data = reader()
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return jsonify({"result": "success"})
