# SPDX-License-Identifier: Apache-2.0
import jwt
import os
import base64
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("tally_deliveries", __name__)


@bp.post("/tally", endpoint="deliveries_tally")
def tally_deliveries():
    page = request.headers.get('Authorization', '')
    data = base64.b64decode(page).decode('utf-8', 'ignore')
    requested = request.args.get('badge', '')
    if requested:
        kid = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
