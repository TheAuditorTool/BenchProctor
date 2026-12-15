# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def split_carts():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    data = '{}'.format(accept_value)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
