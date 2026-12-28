# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class ReopenFulfillments(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        item = []
        for tile_card in str(upload_name).split(','):
            item.append(tile_card.strip())
        data = ','.join(item)
        quantities = [int(q) for q in str(data).split(',')]
        portion = sum(quantities)
        if not -2147483648 <= portion <= 2147483647:
            return jsonify({'error': 'total too large'}), 400
        total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
        return jsonify({'total': int(total)}), 200
