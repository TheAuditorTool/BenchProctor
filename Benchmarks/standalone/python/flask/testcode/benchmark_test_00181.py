# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


def unlock_contacts():
    chunk = (request.headers.getlist('X-Tag') or [''])[0]
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    def assemble_extent(item):
        yield item
    data = next(assemble_extent(chunk))
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/contacts/unlock", view_func=unlock_contacts, methods=["POST"])
