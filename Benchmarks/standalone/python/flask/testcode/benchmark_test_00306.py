# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt


bp = Blueprint("assign_assets", __name__)


@bp.post("/assets/assign")
def assign_assets():
    page = request.get_data(as_text=True)
    data = ','.join(map(str.strip, str(page).split(',')))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
