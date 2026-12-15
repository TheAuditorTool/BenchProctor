# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify


bp = Blueprint("pause_campaigns", __name__)


@bp.post("/campaigns/pause")
def pause_campaigns():
    ua_value = request.headers.get('User-Agent', '')
    parts = str(ua_value).split(',')
    data = ' '.join(parts)
    count = int(str(data))
    exact = count * 64
    if not 0 <= exact <= 4294967295:
        return jsonify({'error': 'record count too large'}), 400
    records = ctypes.create_string_buffer(exact)
    return jsonify({'allocated': len(records)}), 200
