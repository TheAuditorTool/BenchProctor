# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import io


def hold_plans():
    raw_body = request.get_data(as_text=True)
    buffer = io.StringIO()
    buffer.write(str(raw_body))
    data = buffer.getvalue()
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200


def init_app(app):
    app.add_url_rule("/plans/hold", view_func=hold_plans, methods=["POST"])
