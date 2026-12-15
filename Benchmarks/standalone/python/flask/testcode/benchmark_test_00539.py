# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def reassign_milestones():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': origin_value}
    data = options['value']
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200
