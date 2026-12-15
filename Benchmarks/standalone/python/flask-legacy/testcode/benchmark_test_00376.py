# SPDX-License-Identifier: Apache-2.0
import timeit
from dataclasses import dataclass
from flask import request, jsonify
import re
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def settle_itineraries():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    form = FormData(payload=graphql_var)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    timeit.timeit(stmt=str(processed), number=1)
    return jsonify({"result": "success"})
