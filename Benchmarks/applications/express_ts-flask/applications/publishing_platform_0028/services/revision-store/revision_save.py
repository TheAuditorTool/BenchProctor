# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("save_revision", __name__)


def save_revision():
    summary = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(summary) + "'")
    return jsonify({"result": "success"})


bp.add_url_rule("/save_revision", view_func=save_revision, methods=["POST"])
