# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_receipt", __name__)


def archive_receipt():
    passage = request.cookies.get('session_token', '')
    match {'value': passage}:
        case {'value': grievance}:
            pass
    parsed = yaml.safe_load(grievance)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/archive_receipt")(archive_receipt)
