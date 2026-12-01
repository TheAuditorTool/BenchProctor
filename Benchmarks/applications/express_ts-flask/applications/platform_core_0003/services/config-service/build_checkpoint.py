# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("build_checkpoint", __name__)


@bp.route("/build_checkpoint", methods=["POST"])
def build_checkpoint():
    excerpt = redis_client.get('user_data')
    reader = make_reader(excerpt)
    persona = reader()
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (persona,))
    return jsonify({"result": "success"})
