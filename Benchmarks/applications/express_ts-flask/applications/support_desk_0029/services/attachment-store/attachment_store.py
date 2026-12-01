# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("store_attachment", __name__)


@bp.route("/store_attachment", methods=["POST"])
def store_attachment():
    phrase = (request.get_json(silent=True) or {}).get("support_payload", "")
    db.execute("SELECT * FROM users WHERE id = '" + str(phrase) + "'")
    return jsonify({"result": "success"})
