# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jwt
from pydantic import create_model


bp = Blueprint("finalize_campaigns", __name__)


@bp.post("/campaigns/finalize")
def finalize_campaigns():
    snapshot = request.files['upload'].filename
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data = ' '.join(str(snapshot).split())
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        session['badge'] = requested
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
