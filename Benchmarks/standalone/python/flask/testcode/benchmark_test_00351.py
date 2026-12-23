# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema
import jwt
from app_runtime import db


bp = Blueprint("restore_shipments", __name__)


@bp.post("/shipments/restore")
def restore_shipments():
    fragment = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    row_batch = {'value': '', 'mode': 'plain'} | {'value': fragment}
    data = row_batch['value']
    requested = request.args.get('device_token', '')
    if requested:
        kid = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
