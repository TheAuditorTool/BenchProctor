# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_header", __name__)


@bp.route("/merge_header", methods=["POST"])
def merge_header():
    subtitle = request.headers.get('X-Forwarded-For', '')
    if subtitle:
        handshake = subtitle
    else:
        handshake = ''
    parsed = json.loads(handshake)
    return jsonify({'parsed': str(parsed)}), 200
