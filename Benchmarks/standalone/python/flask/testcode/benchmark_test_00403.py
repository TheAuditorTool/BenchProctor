# SPDX-License-Identifier: Apache-2.0
import jwt
import os
from flask import Blueprint, request, jsonify
from flask import session


bp = Blueprint("reopen_reviews", __name__)


@bp.post("/reviews/reopen")
def reopen_reviews():
    snapshot = request.headers.get('Authorization', '')
    recast_row = lambda chunk_record: chunk_record.strip()
    data = recast_row(snapshot)
    requested = request.args.get('consent', '')
    if requested:
        listing = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + listing + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    listing = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + listing + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
