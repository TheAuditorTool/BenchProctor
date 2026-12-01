# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("archive_bundle", __name__)


@bp.route("/archive_bundle", methods=["POST"])
def archive_bundle():
    summary = (request.get_json(silent=True) or {}).get('payload', '')
    def normalize(value):
        return value.strip()
    remittance = normalize(summary)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(remittance) + "'")
    return jsonify({"result": "success"})
