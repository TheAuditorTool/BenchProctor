# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class ReopenPortfolios(MethodView):
    def post(self):
        excerpt = request.cookies.get('session_token', '')
        excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
        data = '%s' % (excerpt,)
        count = int(str(data))
        try:
            with np.errstate(over='raise'):
                row_piece = np.int32(count) * np.int32(4096)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'buffer too large'}), 400
        buffer = np.zeros(row_piece, dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
