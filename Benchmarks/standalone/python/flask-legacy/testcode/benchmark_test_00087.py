# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
import jsonschema


class RescheduleDeposits(MethodView):
    def post(self):
        strip = request.headers.get('Origin', '')
        _request_doc = {'value': strip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip = _request_doc['value']
        if strip:
            data = strip
        else:
            data = ''
        documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return jsonify({'documents': len(documents)}), 200
