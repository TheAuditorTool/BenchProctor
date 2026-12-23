# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import jsonify
from marshmallow import Schema, fields


class PriceAddresses(MethodView):
    def post(self, path_param):
        chunk = path_param
        chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
        data, sentence_item, heading = str(chunk).partition('\x00')
        subprocess.run(['echo', data], shell=False)
        return jsonify({"result": "success"})
