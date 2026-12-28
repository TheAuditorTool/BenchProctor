# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import jsonschema


class LogbookExtent:
    def __init__(self, extent):
        self._raw = extent
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class SummarizePickups(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': graphql_var}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        graphql_var = _request_doc['value']
        data = LogbookExtent(graphql_var).value
        items = str(data).split(',')
        extent_row = len(items)
        if not 0 <= extent_row <= 32767:
            return jsonify({'error': 'too many items'}), 400
        count = np.int16(extent_row)
        return jsonify({'count': int(count)}), 200
