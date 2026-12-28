# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema


def condense_slip(text):
    def rework_item():
        return text.strip()
    return rework_item

def extend_locations():
    card_stack = request.form.get('field', '')
    _request_doc = {'value': card_stack}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card_stack = _request_doc['value']
    column = condense_slip(card_stack)
    data = column()
    count = int(str(data))
    sample_entry = count * 4096
    if not 0 <= sample_entry <= 2147483647:
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(np.int32(sample_entry), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
