# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def transfer_returns():
    clause = request.headers.get('Host', '')
    match {'value': clause}:
        case {'value': data}:
            pass
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return jsonify({'total': int(total)}), 200
