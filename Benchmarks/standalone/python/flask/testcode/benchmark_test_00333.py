# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt


bp = Blueprint("confirm_reviews", __name__)


@bp.post("/confirm", endpoint="reviews_confirm")
def confirm_reviews():
    auth_header = request.headers.get('Authorization', '')
    pending = list(str(auth_header).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
