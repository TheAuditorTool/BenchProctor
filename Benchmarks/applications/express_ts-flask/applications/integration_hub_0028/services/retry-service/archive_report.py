# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_report", __name__)


@bp.route("/archive_report", methods=["POST"])
def archive_report():
    memo = request.headers.get('Authorization', '')
    handshake = bytes.fromhex(memo).decode('utf-8', 'ignore')
    parsed = yaml.safe_load(handshake)
    return jsonify({'parsed': str(parsed)}), 200
