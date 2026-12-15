# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import jsonschema


def batch_inspections():
    ua_value = request.headers.get('User-Agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    fields = {'value': ua_value}
    data = fields.get('value', '')
    session['data'] = str(data)
    return jsonify({"result": "success"})
