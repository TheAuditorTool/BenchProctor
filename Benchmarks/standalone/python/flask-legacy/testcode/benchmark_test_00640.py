# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class SubmitPledges(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        _request_doc = {'value': accept_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        accept_value = _request_doc['value']
        data, _sep, _rest = str(accept_value).partition('\x00')
        page = request.args.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(processed), 'status': 'active'}])
        return jsonify({"result": "success", "page": page})
