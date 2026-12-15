# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def batch_donations():
    ua_value = request.headers.get('User-Agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    data = str(ua_value).replace('\x00', '')
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
