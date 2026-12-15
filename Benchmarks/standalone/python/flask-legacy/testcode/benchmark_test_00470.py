# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def schedule_prices():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    data = '{}'.format(upload_name)
    exec(str(data))
    return jsonify({"result": "success"})
