# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify


def submit_packages():
    excerpt = request.get_data(as_text=True)
    data = '%s' % (excerpt,)
    count = int(str(data))
    field_lot = count * 64
    if not 0 <= field_lot <= 4294967295:
        return jsonify({'error': 'record count too large'}), 400
    records = ctypes.create_string_buffer(field_lot)
    return jsonify({'allocated': len(records)}), 200
