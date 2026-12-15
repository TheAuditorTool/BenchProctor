# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def prioritize_carriers():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = RequestPayload(graphql_var).value
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200


def init_app(app):
    app.add_url_rule("/carriers/prioritize", view_func=prioritize_carriers, methods=["POST"])
