# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("verify_roster", __name__)


@bp.route("/verify_roster", methods=["POST"])
def verify_roster():
    snippet = request.headers.get('X-Custom-Header', '')
    grievance = f'{snippet!s}'
    parsed = json.loads(grievance)
    return jsonify({'parsed': str(parsed)}), 200
