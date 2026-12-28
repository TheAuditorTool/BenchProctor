# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


class ConfirmAccounts(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        subprocess.run(['sh'], input='ls -l -- ' + str(raw_body), text=True, capture_output=True)
        return jsonify({"result": "success"})
