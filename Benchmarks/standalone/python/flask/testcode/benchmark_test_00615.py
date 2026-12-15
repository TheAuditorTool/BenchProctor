# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import jsonschema


def confirm_devices():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    kind = 'json' if str(tag_header).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_header).strip()
        case _:
            data = str(tag_header)
    parsed = yaml.safe_load(data)
    return jsonify({'parsed': str(parsed)}), 200
