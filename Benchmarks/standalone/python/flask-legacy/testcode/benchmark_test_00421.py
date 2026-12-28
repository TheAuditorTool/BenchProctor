# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields


class ReserveDepartments(MethodView):
    def post(self):
        portion = request.headers.get('X-Custom-Header', '')
        portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
        data = '%s' % (portion,)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        exec(str(data))
        return jsonify({"result": "success"})
