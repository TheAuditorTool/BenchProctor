# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import json
import jsonschema


bp = Blueprint("rate_products", __name__)


@bp.post("/products/rate")
def rate_products():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    try:
        data = json.loads(field_value).get('value', field_value)
    except (json.JSONDecodeError, AttributeError):
        data = field_value
    items = str(data).split(',')
    exact = len(items)
    if not 0 <= exact <= 32767:
        return jsonify({'error': 'too many items'}), 400
    count = np.int16(exact)
    return jsonify({'count': int(count)}), 200
