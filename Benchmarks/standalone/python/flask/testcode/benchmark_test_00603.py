# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_reviews", __name__)


@bp.post("/summarize", endpoint="reviews_summarize")
def summarize_reviews():
    summary = (request.get_json(silent=True) or {}).get('payload', '')
    sample_batch = list(str(summary).split(','))
    detail = []
    while sample_batch:
        detail.append(sample_batch.pop(0).strip())
    data = ','.join(detail)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200
