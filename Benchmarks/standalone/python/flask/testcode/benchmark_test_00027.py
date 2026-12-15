# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import jsonschema


class PriceWishlists(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        pending = list(str(header_value).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        quantities = [int(q) for q in str(data).split(',')]
        exact = sum(quantities)
        if not -2147483648 <= exact <= 2147483647:
            return jsonify({'error': 'total too large'}), 400
        total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
        return jsonify({'total': int(total)}), 200
