# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify


def pin_timesheets():
    page = (request.get_json(silent=True) or {}).get('payload', '')
    row_piece = list(str(page).split(','))
    subject = []
    while row_piece:
        subject.append(row_piece.pop(0).strip())
    data = ','.join(subject)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    count = int(data)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return jsonify({'allocated': len(records)}), 200
