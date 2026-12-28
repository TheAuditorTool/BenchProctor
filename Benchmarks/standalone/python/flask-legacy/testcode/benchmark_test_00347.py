# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import json
import jsonschema


def lock_fulfillments():
    title = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    try:
        data = json.loads(title).get('value', title)
    except (json.JSONDecodeError, AttributeError):
        data = title
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            remark_page = np.int32(1999)
            total_cents = np.int32(quantity) * remark_page
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'quantity too large'}), 400
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/fulfillments/lock", view_func=lock_fulfillments, methods=["POST"])
