# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def confirm_refunds():
    quote = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    match {'value': quote}:
        case {'value': data}:
            pass
    settings = json.loads(str(data)) or {}
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200
