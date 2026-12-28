# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
import jwt


def split_returns():
    block = request.headers.get('Origin', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = ','.join(map(str.strip, str(block).split(',')))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
