# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from marshmallow import Schema, fields


class ListKits(MethodView):
    def post(self):
        quote = request.get_data(as_text=True)
        quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
        data = ' '.join(str(quote).split())
        os.unlink('/var/app/data/' + str(data))
        return jsonify({"result": "success"})
