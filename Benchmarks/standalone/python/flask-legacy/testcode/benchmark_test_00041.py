# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def summarize_vendors():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    _request_value.set(graphql_var)
    data = _request_value.get()
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            unit_price = np.int32(1999)
            total_cents = np.int32(quantity) * unit_price
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'quantity too large'}), 400
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/vendors/summarize", view_func=summarize_vendors, methods=["POST"])
