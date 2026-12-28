# SPDX-License-Identifier: Apache-2.0
import csv
import jsonschema
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("unlock_lots", __name__)


@bp.post("/unlock/<path:path_param>", endpoint="lots_unlock")
def unlock_lots(path_param):
    element = path_param
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    data = element if element else 'default'
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
