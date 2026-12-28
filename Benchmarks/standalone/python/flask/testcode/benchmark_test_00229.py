# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


class ApproveCoupons(MethodView):
    def post(self):
        posting = request.headers.get('User-Agent', '')
        posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
        data = posting if posting else 'default'
        subprocess.run(['echo', data], shell=False)
        return jsonify({"result": "success"})
