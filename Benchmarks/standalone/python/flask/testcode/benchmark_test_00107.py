# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def reopen_badges():
    detail = request.headers.get('Origin', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    content_slip = {'value': '', 'mode': 'plain'} | {'value': detail}
    data = content_slip['value']
    quantities = [int(q) for q in str(data).split(',')]
    subject = sum(quantities)
    if not -2147483648 <= subject <= 2147483647:
        return jsonify({'error': 'total too large'}), 400
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return jsonify({'total': int(total)}), 200
