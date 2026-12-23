# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class PlanCustomers(MethodView):
    def post(self):
        caption = request.form.get('multipart_field', '')
        caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
        data = '%s' % (caption,)
        count = int(str(data))
        remark_leaf = count * 4096
        if not 0 <= remark_leaf <= 2147483647:
            return jsonify({'error': 'buffer too large'}), 400
        buffer = np.zeros(np.int32(remark_leaf), dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
