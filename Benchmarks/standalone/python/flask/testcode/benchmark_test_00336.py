# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
from flask import request, jsonify
import jsonschema


class ExtendProducts(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        data = '%s' % str(origin_value)
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
        return jsonify({'digest': str(digest)}), 200
