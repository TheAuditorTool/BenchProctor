# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("publish_artifact", __name__)


@bp.route("/publish_artifact", methods=["POST"])
def publish_artifact():
    caption = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(caption) + "'")
    return jsonify({"result": "success"})
