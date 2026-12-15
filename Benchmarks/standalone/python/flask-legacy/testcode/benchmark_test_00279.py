# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def settle_categories():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '{}'.format(graphql_var)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
