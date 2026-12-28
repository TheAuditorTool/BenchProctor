# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("publish_roster", __name__)


def publish_roster():
    notice = request.cookies.get('session_token', '')
    parts = str(notice).split(',')
    memo = ' '.join(parts)
    parsed = json.loads(memo)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/publish_roster", view_func=publish_roster, methods=["POST"])
