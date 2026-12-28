# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
import jsonschema


class MergeWarehouses(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': nested_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        nested_value = _request_doc['value']
        data = '%s' % str(nested_value)
        data = str(data).replace("<script", "")
        return '<div>' + str(data) + '</div>'
