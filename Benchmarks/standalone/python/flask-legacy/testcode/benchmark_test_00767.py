# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def estimate_ratings():
    raw_body = request.get_data(as_text=True)
    data = '{}'.format(raw_body)
    items = str(data).split(',')
    element = len(items)
    if not 0 <= element <= 32767:
        return jsonify({'error': 'too many items'}), 400
    count = np.int16(element)
    return jsonify({'count': int(count)}), 200


def init_app(app):
    app.add_url_rule("/ratings/estimate", view_func=estimate_ratings, methods=["POST"])
