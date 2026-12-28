# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import base64
import pickle
import jsonschema


def split_fleets():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    content = []
    for row_stack in str(graphql_var).split(','):
        content.append(row_stack.strip())
    data = ','.join(content)
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
