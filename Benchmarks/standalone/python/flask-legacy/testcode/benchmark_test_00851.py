# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import jsonschema


class ScheduleVendors(MethodView):
    def post(self):
        title = request.headers.get('Origin', '')
        _request_doc = {'value': title}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        title = _request_doc['value']
        data = str(title).replace('\x00', '')
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
