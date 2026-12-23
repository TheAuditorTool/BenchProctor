# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class HoldRatings(MethodView):
    def post(self):
        excerpt = request.files['upload'].read().decode('utf-8', 'ignore')
        excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
        data = '{}'.format(excerpt)
        quantities = [int(q) for q in str(data).split(',')]
        total = np.int32(0)
        try:
            with np.errstate(over='raise'):
                for quantity in quantities:
                    total = total + np.int32(quantity)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'total too large'}), 400
        return jsonify({'total': int(total)}), 200
