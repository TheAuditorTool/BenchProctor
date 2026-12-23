# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
from marshmallow import Schema, fields


class FinalizeSuppliers(MethodView):
    def post(self):
        quote = request.headers.get('Host', '')
        quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
        data = '{}'.format(quote)
        session['data'] = str(data)
        return jsonify({"result": "success"})
