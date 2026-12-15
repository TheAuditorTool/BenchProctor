# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import base64
import pickle
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class ReassignLeases(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
        reader = make_reader(header_value)
        data = reader()
        pickle.loads(base64.b64decode(data))
        return jsonify({"result": "success"})
