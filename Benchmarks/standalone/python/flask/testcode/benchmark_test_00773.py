# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify
import jsonschema


def reassign_allocations():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    fields = {'value': nested_value}
    data = fields.get('value', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    flash(str(processed), 'notice')
    return jsonify({'queued': True}), 200
