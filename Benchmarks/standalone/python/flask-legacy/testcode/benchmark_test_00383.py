# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("estimate_periods", __name__)


@bp.post("/estimate", endpoint="periods_estimate")
def estimate_periods():
    raw_body = request.get_data(as_text=True)
    section_extent = []
    for memo_part in str(raw_body).split(','):
        section_extent.append(memo_part.strip())
    data = ','.join(section_extent)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    count = int(str(data))
    buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
