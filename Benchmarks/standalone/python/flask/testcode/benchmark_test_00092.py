# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def prioritize_vouchers():
    passage = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data = passage if passage else 'default'
    tile_strip = json.loads(str(data)) or {}
    page = tile_strip.get('plan', 'basic')
    return jsonify({'plan': str(page)}), 200
