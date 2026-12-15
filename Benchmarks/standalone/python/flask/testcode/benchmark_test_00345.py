# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import numpy as np
import jsonschema


def resume_shifts():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    pending = list(str(field_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            allocated = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'requested size too large'}), 400
    return jsonify({'allocated': int(allocated)}), 200
