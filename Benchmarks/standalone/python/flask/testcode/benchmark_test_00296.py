# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import ctypes
import jsonschema


class ShowLoans(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': graphql_var}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        graphql_var = _request_doc['value']
        unfold_leaf = lambda column: column.strip()
        data = unfold_leaf(graphql_var)
        requested = int(str(data))
        text_entry = ctypes.c_int32(requested + 1).value
        return jsonify({'wrapped': text_entry}), 200
