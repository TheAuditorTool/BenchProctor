# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import jsonschema


def create_surveys():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = str(multipart_value).replace('\x00', '')
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
