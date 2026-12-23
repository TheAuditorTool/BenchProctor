# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def merge_quotes():
    card = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    match {'value': card}:
        case {'value': data}:
            pass
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200
