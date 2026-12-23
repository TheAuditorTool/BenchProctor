# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def reconcile_payouts():
    sentence = request.headers.get('Origin', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = f'{sentence!s}'
    quantities = [int(q) for q in str(data).split(',')]
    phrase_card = sum(quantities)
    if not -2147483648 <= phrase_card <= 2147483647:
        return jsonify({'error': 'total too large'}), 400
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return jsonify({'total': int(total)}), 200
