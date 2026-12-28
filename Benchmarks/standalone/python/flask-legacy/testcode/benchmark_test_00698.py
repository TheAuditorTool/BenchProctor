# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema


class SplitBalances(MethodView):
    def post(self):
        element = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': element}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        element = _request_doc['value']
        data = '{}'.format(element)
        try:
            data = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        requested = int(data)
        subject_field = min(requested + 1, 2147483647)
        return jsonify({'allocated': subject_field}), 200
