# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import jsonschema


def plan_estimates():
    heading = (request.get_json(silent=True) or {}).get('payload', '')
    outline_line = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(outline_line)
    heading = outline_line['value']
    if heading:
        data = heading
    else:
        data = ''
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
