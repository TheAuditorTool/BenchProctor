# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("unlock_terms", __name__)


@bp.post("/unlock", endpoint="terms_unlock")
def unlock_terms():
    raw_body = request.get_data(as_text=True)
    data = '{}'.format(raw_body)
    items = str(data).split(',')
    count = np.int16(0)
    for item in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
