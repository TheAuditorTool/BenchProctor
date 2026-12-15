# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import io
import jsonschema


def notify_articles():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(graphql_var))
    data = buffer.getvalue()
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
