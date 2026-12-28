# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import jsonschema


def rate_jobs():
    field = request.headers.get('Origin', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = str(field).replace('\x00', '')
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
