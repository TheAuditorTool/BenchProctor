# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import numpy as np
import jsonschema


bp = Blueprint("plan_vouchers", __name__)


@bp.post("/plan", endpoint="vouchers_plan")
def plan_vouchers():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = str(tag_value)[:1048576]
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            allocated = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'requested size too large'}), 400
    return jsonify({'allocated': int(allocated)}), 200
