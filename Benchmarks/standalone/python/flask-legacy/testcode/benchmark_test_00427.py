# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import jsonschema


def suspend_collections():
    column = request.files['upload'].filename
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    pending = list(str(column).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
