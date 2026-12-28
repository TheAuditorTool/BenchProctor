# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def pin_transfers():
    summary = request.files['upload'].filename
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    content_field = {'value': summary}
    data = content_field.get('value', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
