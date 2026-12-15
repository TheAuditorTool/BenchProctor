# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import jsonschema


def duplicate_payments():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = ','.join(map(str.strip, str(origin_value).split(',')))
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
