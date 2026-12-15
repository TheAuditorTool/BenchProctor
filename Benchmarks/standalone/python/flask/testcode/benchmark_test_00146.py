# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


class AssignPartners(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
        data, _sep, _rest = str(accept_value).partition('\x00')
        subprocess.call(['echo', data], shell=False)
        return jsonify({"result": "success"})
