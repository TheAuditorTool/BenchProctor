# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("merge_digest", __name__)


def merge_digest():
    synopsis = request.headers.get('Accept', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': synopsis})
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_digest", view_func=merge_digest, methods=["POST"])
