# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify


def reassign_contracts():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        jsonschema.validate(str(forwarded_host), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = forwarded_host
    with open('output.csv', 'a') as fh:
        fh.write(str(processed) + ',data\n')
    return jsonify({"result": "success", "page": page})
