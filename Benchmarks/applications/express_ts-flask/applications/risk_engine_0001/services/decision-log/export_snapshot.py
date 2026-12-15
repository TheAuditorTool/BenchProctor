# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("export_snapshot", __name__)


@bp.route("/export_snapshot", methods=["POST"])
def export_snapshot():
    heading = request.cookies.get('session_token', '')
    grievance = base64.b64decode(heading).decode('utf-8', 'ignore')
    parsed = json.JSONDecoder().decode(str(grievance))
    return jsonify({'parsed': str(parsed)}), 200
