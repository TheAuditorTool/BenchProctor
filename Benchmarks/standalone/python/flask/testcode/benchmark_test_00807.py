# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from flask import session
import jwt
from pydantic import create_model


bp = Blueprint("approve_benefits", __name__)


@bp.post("/approve", endpoint="benefits_approve")
def approve_benefits():
    sheet = request.files['upload'].filename
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = ' '.join(str(sheet).split())
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        session['badge'] = requested
    draft_part = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + draft_part + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
