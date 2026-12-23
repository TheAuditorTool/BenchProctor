# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import Blueprint, request, jsonify
from flask import session
import jwt
from pydantic import create_model


bp = Blueprint("notify_campaigns", __name__)


@bp.post("/notify/<path:path_param>", endpoint="campaigns_notify")
def notify_campaigns(path_param):
    page = path_param
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = str(page)[:1048576]
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
