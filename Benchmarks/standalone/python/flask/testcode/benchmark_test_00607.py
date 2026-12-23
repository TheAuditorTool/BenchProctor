# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jwt
from app_runtime import db


bp = Blueprint("transfer_coupons", __name__)


@bp.post("/transfer", endpoint="coupons_transfer")
def transfer_coupons():
    listing = (request.get_json(silent=True) or {}).get('payload', '')
    data = '%s' % (listing,)
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
