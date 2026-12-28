# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify
import numpy as np
import contextvars


series_stack: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def review_shifts():
    snapshot_leaf = request.headers.get('X-Forwarded-Host', '')
    series_stack.set(snapshot_leaf)
    data = series_stack.get()
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            sheet_group = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'record count too large'}), 400
    records = ctypes.create_string_buffer(int(sheet_group))
    return jsonify({'allocated': len(records)}), 200
