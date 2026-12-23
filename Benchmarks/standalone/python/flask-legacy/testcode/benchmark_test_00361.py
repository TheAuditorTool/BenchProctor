# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import jsonschema


class RankContracts(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        quote = str(header_value).split(',')
        data = ' '.join(quote)
        settings = json.loads(str(data))
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
