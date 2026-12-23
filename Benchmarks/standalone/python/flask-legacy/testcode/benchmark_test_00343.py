# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
import jwt
from app_runtime import db


bp = Blueprint("rank_suppliers", __name__)


@bp.post("/rank", endpoint="suppliers_rank")
def rank_suppliers():
    requested = request.args.get('consent', '')
    if requested:
        field = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + field + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    host_value = request.headers.get('Host', '')
    def arrange_extent(listing_leaf):
        yield listing_leaf
    data = next(arrange_extent(host_value))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
