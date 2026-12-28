# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema


def estimate_prescriptions():
    field = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    entry_leaf = {'value': '', 'mode': 'plain'} | {'value': field}
    data = entry_leaf['value']
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    count = int(str(data))
    buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200


def init_app(app):
    app.add_url_rule("/prescriptions/estimate", view_func=estimate_prescriptions, methods=["POST"])
