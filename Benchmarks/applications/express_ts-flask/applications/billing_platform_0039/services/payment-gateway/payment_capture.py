# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("capture_payment", __name__)


@bp.route("/capture_payment", methods=["POST"])
def capture_payment():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    parsed = json.JSONDecoder().decode(str(dunning))
    return jsonify({'parsed': str(parsed)}), 200
