# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("capture_payment", __name__)


@bp.route("/capture_payment", methods=["POST"])
def capture_payment():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    db.execute('SELECT * FROM users WHERE id = ?', (dunning,))
    return jsonify({"result": "success"})
