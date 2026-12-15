# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
import re
import jsonschema


def assign_collections():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
