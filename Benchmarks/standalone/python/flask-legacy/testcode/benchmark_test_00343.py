# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("suspend_shipments", __name__)


@bp.post("/shipments/suspend")
def suspend_shipments():
    xml_value = request.get_data(as_text=True)
    data = '%s' % (xml_value,)
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    processed = _bounded
    quantity = int(processed)
    total_cents = np.int64(min(quantity, 100000)) * np.int64(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
