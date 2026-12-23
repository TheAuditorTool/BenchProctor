# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import jsonschema


class BatchRegistrations(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        card = str(header_value).split(',')
        data = ' '.join(card)
        settings = json.loads(str(data))
        if settings is None:
            return jsonify({'error': 'no settings'}), 400
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
