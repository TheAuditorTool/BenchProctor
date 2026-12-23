# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt
from pydantic import create_model


bp = Blueprint("notify_drivers", __name__)


@bp.post("/notify", endpoint="drivers_notify")
def notify_drivers():
    listing = request.headers.get('User-Agent', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    def derive_part(cell_panel):
        return cell_panel.strip()
    data = derive_part(listing)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
