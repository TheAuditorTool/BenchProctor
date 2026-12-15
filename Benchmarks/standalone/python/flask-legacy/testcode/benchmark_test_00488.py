# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class TrackExpenses(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': nested_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        nested_value = _request_doc['value']
        reader = make_reader(nested_value)
        data = reader()
        return Response('<div>' + str(data) + '</div>', mimetype='text/html')
