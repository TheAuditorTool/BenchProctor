# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("store_attachment", __name__)


@bp.route("/store_attachment", methods=["POST"])
def store_attachment():
    footnote = (request.get_json(silent=True) or {}).get("support_payload", "")
    parsed = json.loads(footnote)
    return jsonify({'parsed': str(parsed)}), 200
