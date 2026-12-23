# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import ctypes


def pin_wishlists():
    summary = request.headers.get('X-Forwarded-Host', '')
    data = ' '.join(str(summary).split())
    requested = int(str(data))
    part_block = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': part_block}), 200
