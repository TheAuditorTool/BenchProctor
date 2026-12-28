# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import jsonschema


class CancelPortfolios(MethodView):
    def post(self):
        column = request.headers.get('Origin', '')
        _request_doc = {'value': column}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        column = _request_doc['value']
        if column:
            data = column
        else:
            data = ''
        digest = hashlib.sha3_256(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
