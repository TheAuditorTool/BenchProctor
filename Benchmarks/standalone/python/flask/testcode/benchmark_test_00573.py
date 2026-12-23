# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt


bp = Blueprint("prioritize_suppliers", __name__)


@bp.post("/prioritize", endpoint="suppliers_prioritize")
def prioritize_suppliers():
    notice = request.get_data(as_text=True)
    data = ','.join(map(str.strip, str(notice).split(',')))
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
