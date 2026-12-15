# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


class PriceReceipts(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        data, _sep, _rest = str(raw_body).partition('\x00')
        subprocess.check_output(['ls', '-l', '--', data])
        return jsonify({"result": "success"})
