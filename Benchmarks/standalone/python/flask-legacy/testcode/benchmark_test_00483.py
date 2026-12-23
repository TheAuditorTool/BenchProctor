# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, request, jsonify
import jwt


bp = Blueprint("prioritize_orders", __name__)


@bp.post("/orders/prioritize")
def prioritize_orders():
    draft = request.cookies.get('session_token', '')
    data = base64.b64decode(draft).decode('utf-8', 'ignore')
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
