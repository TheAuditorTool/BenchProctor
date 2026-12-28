# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("rotate_report", __name__)


@bp.route("/rotate_report", methods=["POST"])
def rotate_report():
    phrase = redis_client.get('user_data')
    def normalize(value):
        return value.strip()
    footnote = normalize(phrase)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(footnote) + "'")
    return jsonify({"result": "success"})
