# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("transfer_shipments", __name__)


@bp.post("/transfer", endpoint="shipments_transfer")
def transfer_shipments():
    cookie_value = request.cookies.get('session_token', '')
    data = str(cookie_value).replace('\x00', '')
    parsed = json.loads(data)
    return jsonify({'parsed': str(parsed)}), 200
