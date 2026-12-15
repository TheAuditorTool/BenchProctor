# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import functools
import jsonschema


class SummarizeCredits(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        assemble = functools.partial(''.join, [str(header_value)])
        data = assemble()
        quantities = [int(q) for q in str(data).split(',')]
        total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
        return jsonify({'total': int(total)}), 200
