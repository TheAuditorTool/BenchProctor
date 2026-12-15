# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
import jsonschema


class RescheduleEstimates(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        _request_doc = {'value': tag_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_header = _request_doc['value']
        options = {'value': '', 'mode': 'plain'} | {'value': tag_header}
        data = options['value']
        parsed = yaml.safe_load(data)
        return jsonify({'parsed': str(parsed)}), 200
