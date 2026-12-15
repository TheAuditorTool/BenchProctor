# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("update_carriers", __name__)


@bp.post("/carriers/update")
def update_carriers():
    ua_value = request.headers.get('User-Agent', '')
    data = '{}'.format(ua_value)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
