# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def settle_menus():
    ua_value = request.headers.get('User-Agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    parts = str(ua_value).split(',')
    data = ' '.join(parts)
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200
