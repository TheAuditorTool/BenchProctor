# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import io
from marshmallow import Schema, fields, validate, ValidationError


bp = Blueprint("pause_parcels", __name__)


@bp.post("/parcels/pause")
def pause_parcels():
    subject = (request.headers.getlist('X-Tag') or [''])[0]
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    tile_page = io.StringIO()
    tile_page.write(str(subject))
    data = tile_page.getvalue()
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
