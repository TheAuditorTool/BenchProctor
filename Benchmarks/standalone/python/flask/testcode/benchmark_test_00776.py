# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


def archive_menus():
    sheet = request.headers.get('X-Forwarded-Host', '')
    data = '%s' % (sheet,)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
