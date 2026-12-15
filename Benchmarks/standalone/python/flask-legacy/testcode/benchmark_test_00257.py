# SPDX-License-Identifier: Apache-2.0
import numpy as np
from dataclasses import dataclass
from flask import request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def submit_fulfillments():
    raw_body = request.get_data(as_text=True)
    form = FormData(payload=raw_body)
    data = form.payload
    quantity = int(str(data))
    exact = quantity * 1999
    if not -2147483648 <= exact <= 2147483647:
        return jsonify({'error': 'quantity too large'}), 400
    total_cents = np.int32(exact)
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/fulfillments/submit", view_func=submit_fulfillments, methods=["POST"])
