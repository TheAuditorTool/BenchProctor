# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema


def merge_leads():
    user_id = request.args.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    os.system('echo ' + str(user_id))
    return jsonify({"result": "success"})
