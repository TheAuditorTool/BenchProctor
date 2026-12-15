# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("pin_facilities", __name__)


@bp.post("/pin", endpoint="facilities_pin")
def pin_facilities():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    data = '{}'.format(upload_name)
    owned_records = session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    processed = str(owned_records[int(position)])
    record_id = int(str(processed))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
