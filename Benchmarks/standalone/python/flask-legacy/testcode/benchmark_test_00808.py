# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def activate_prices():
    raw_body = request.get_data(as_text=True)
    data = ' '.join(str(raw_body).split())
    quantity = int(str(data))
    element = quantity * 1999
    if not -2147483648 <= element <= 2147483647:
        return jsonify({'error': 'quantity too large'}), 400
    total_cents = np.int32(element)
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/prices/activate", view_func=activate_prices, methods=["POST"])
