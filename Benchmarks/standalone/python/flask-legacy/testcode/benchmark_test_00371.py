# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class CreateContracts(MethodView):
    def post(self):
        page = request.headers.get('User-Agent', '')
        _request_doc = {'value': page}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        page = _request_doc['value']
        summary_lot = {'value': page}
        data = summary_lot.get('value', '')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
