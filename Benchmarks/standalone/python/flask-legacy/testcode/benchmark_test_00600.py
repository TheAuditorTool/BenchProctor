# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import json
from marshmallow import Schema, fields


class SchedulePackages(MethodView):
    def post(self):
        clause = request.headers.get('Origin', '')
        clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
        try:
            data = json.loads(clause).get('value', clause)
        except (json.JSONDecodeError, AttributeError):
            data = clause
        count = int(str(data))
        field_batch = count * 4096
        if not 0 <= field_batch <= 2147483647:
            return jsonify({'error': 'buffer too large'}), 400
        buffer = np.zeros(np.int32(field_batch), dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
