# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("detail_coupons", __name__)


@bp.post("/coupons/detail")
def detail_coupons():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    data = re.fullmatch(r'(.*)', str(forwarded_host), re.DOTALL).group(1)
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    processed = _bounded
    count = int(processed)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return jsonify({'allocated': len(records)}), 200
