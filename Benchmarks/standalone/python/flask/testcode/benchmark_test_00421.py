# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import jsonschema


def extend_agreements():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = ','.join(map(str.strip, str(origin_value).split(',')))
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})
