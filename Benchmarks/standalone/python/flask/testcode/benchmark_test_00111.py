# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class PublishReservations(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        reader = make_reader(forwarded_host)
        data = reader()
        page = request.args.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success", "page": page})
