# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
import jwt
from app_runtime import db


bp = Blueprint("close_grants", __name__)


@bp.post("/close", endpoint="grants_close")
def close_grants():
    portion = request.get_data(as_text=True)
    caption_group = list(str(portion).split(','))
    fragment = []
    while caption_group:
        fragment.append(caption_group.pop(0).strip())
    data = ','.join(fragment)
    requested = request.args.get('consent', '')
    if requested:
        kid = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
