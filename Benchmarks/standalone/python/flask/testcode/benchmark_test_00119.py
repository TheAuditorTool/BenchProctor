# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify
import functools


def rank_trips():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    assemble = functools.partial(''.join, [str(forwarded_host)])
    data = assemble()
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    processed = _bounded
    count = int(processed)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return jsonify({'allocated': len(records)}), 200


def init_app(app):
    app.add_url_rule("/trips/rank", view_func=rank_trips, methods=["POST"])
