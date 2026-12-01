# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("resolve_header", __name__)


@bp.route("/resolve_header", methods=["POST"])
def resolve_header():
    heading = redis_client.get('user_data')
    handshake = heading.decode('utf-8', 'ignore') if isinstance(heading, bytes) else heading
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(handshake) + "'")
    return jsonify({"result": "success"})
