# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify
import jsonschema
from pydantic import Field, ValidationError, create_model


class DuplicateChannels(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        parts = str(field_value).split(',')
        data = ' '.join(parts)
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return jsonify({"result": "success", "page": page})
