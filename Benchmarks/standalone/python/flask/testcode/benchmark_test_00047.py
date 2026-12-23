# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify


def reshape_lot(raw):
    def present_leaf():
        return raw.strip()
    return present_leaf

class CreateMenus(MethodView):
    def post(self):
        subject = request.headers.get('Host', '')
        sentence_record = reshape_lot(subject)
        data = sentence_record()
        try:
            data = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        count = int(str(data))
        buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
