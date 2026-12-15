# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema
from marshmallow import Schema, fields


bp = Blueprint("transfer_bookings", __name__)


@bp.post("/bookings/transfer")
def transfer_bookings():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
    def normalize(value):
        return value.strip()
    data = normalize(tag_header)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success", "page": page})
