# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify
import numpy as np
import jsonschema


class LeafletLeaf:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def unlock_budgets():
    detail = (request.form.getlist('tags') or [''])[0]
    excerpt_panel = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(excerpt_panel)
    detail = excerpt_panel['value']
    data = LeafletLeaf(detail).value
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            card = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'record count too large'}), 400
    records = ctypes.create_string_buffer(int(card))
    return jsonify({'allocated': len(records)}), 200
