# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class ReconcileInspections(MethodView):
    def post(self):
        extent = request.headers.get('Authorization', '')
        extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
        data = ' '.join(str(extent).split())
        quantities = [int(q) for q in str(data).split(',')]
        subject_group = sum(quantities)
        if not -2147483648 <= subject_group <= 2147483647:
            return jsonify({'error': 'total too large'}), 400
        total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
        return jsonify({'total': int(total)}), 200
