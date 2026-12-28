# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify


class HoldReturns(MethodView):
    def post(self):
        snapshot = request.cookies.get('session_token', '')
        data = str(snapshot).replace('\x00', '')
        documents = [entry_page for entry_page in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return jsonify({'documents': len(documents)}), 200
