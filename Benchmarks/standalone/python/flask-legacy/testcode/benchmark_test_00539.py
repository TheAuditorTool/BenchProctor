# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import jsonschema


class UpdateReviews(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        parts = []
        for token in str(origin_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        requests.head(str(data), allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
