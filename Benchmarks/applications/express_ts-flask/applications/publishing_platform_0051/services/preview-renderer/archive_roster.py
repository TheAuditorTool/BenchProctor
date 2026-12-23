# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("archive_roster", __name__)


def archive_roster():
    note = request.headers.get('Accept', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    def normalize(value):
        return value.strip()
    byline = normalize(note)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(byline) + "'")
    return jsonify({"result": "success"})


bp.post("/archive_roster")(archive_roster)
