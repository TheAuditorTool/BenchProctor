# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def resume_enrollments():
    host_value = request.headers.get('Host', '')
    data = '{}'.format(host_value)
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    processed = _bounded
    quantity = int(processed)
    total_cents = np.int64(min(quantity, 100000)) * np.int64(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
