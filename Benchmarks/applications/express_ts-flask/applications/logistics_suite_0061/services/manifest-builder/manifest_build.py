# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("build_manifest", __name__)


@bp.post("/build_manifest")
def build_manifest():
    memo = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(memo) + "'")
    return jsonify({"result": "success"})
