# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def duplicate_estimates():
    host_value = request.headers.get('Host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    reader = make_reader(host_value)
    data = reader()
    eval(str(data))
    return jsonify({"result": "success"})
