# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify
import jsonschema


def unlock_contracts():
    requested = request.args.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    title = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = title if title else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success", "theme": requested})
