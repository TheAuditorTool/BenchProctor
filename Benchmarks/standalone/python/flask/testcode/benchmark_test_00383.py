# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class ExtendTimesheets(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        def normalize(value):
            return value.strip()
        data = normalize(upload_name)
        items = str(data).split(',')
        count = np.int16(0)
        try:
            with np.errstate(over='raise'):
                for _item in items:
                    count = count + np.int16(1)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'too many items'}), 400
        return jsonify({'count': int(count)}), 200
