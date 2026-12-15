# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import jsonschema
from marshmallow import Schema, fields


bp = Blueprint("reopen_channels", __name__)


@bp.post("/channels/reopen")
def reopen_channels():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(host_value)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success", "page": page})
