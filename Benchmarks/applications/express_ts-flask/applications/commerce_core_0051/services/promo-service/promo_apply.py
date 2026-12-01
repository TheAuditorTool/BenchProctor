# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("apply_promo", __name__)


@bp.route("/apply_promo", methods=["POST"])
def apply_promo():
    quotation = (request.get_json(silent=True) or {}).get("orders_payload", "")
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(quotation) + "'")
    return jsonify({"result": "success"})
