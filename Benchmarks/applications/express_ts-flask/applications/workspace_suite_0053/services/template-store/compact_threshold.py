# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("compact_threshold", __name__)


@bp.route("/compact_threshold", methods=["POST"])
def compact_threshold():
    tagline = request.headers.get('Authorization', '')
    strip_value = lambda v: v.strip()
    memo = strip_value(tagline)
    parsed = json.loads(memo)
    return jsonify({'parsed': str(parsed)}), 200
