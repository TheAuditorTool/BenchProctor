# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class ExtendOrders(MethodView):
    def post(self):
        extent = request.form.get('field', '')
        _request_doc = {'value': extent}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        extent = _request_doc['value']
        data = [item for item in [extent, None] if item is not None][0]
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
