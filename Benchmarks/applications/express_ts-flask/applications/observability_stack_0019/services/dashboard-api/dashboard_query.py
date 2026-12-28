# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("query_dashboard", __name__)


def query_dashboard():
    excerpt = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(excerpt) + "'"))
    return jsonify({'found': row is not None}), 200


bp.post("/query_dashboard")(query_dashboard)
