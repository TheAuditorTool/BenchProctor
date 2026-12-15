# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
import jsonschema


class SummarizeMemberships(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': graphql_var}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        graphql_var = _request_doc['value']
        fields = {'value': graphql_var}
        data = fields.get('value', '')
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        processed = _coerced
        timeit.timeit(stmt=str(processed), number=1)
        return jsonify({"result": "success"})
