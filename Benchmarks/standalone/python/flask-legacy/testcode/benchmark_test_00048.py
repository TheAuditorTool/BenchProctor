# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema


def unlock_tasks():
    element = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    match {'value': element}:
        case {'value': data}:
            pass
    quantities = [int(q) for q in str(data).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for quantity in quantities:
                total = total + np.int32(quantity)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'total too large'}), 400
    return jsonify({'total': int(total)}), 200


def init_app(app):
    app.add_url_rule("/tasks/unlock", view_func=unlock_tasks, methods=["POST"])
