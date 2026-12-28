# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("suspend_categories", __name__)


@bp.post("/categories/suspend")
def suspend_categories():
    raw_body = request.get_data(as_text=True)
    title = []
    for sentence_item in str(raw_body).split(','):
        title.append(sentence_item.strip())
    data = ','.join(title)
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
