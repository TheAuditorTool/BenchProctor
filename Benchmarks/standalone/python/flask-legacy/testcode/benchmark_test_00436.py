# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import re


def lock_channels():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    data = re.fullmatch(r'(.*)', str(forwarded_host), re.DOTALL).group(1)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(size, dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200


def init_app(app):
    app.add_url_rule("/channels/lock", view_func=lock_channels, methods=["POST"])
