# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("format_trace", __name__)


def format_trace():
    heading = request.headers.get('Accept', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    reader = make_reader(heading)
    cohort = reader()
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (cohort,))
    return jsonify({"result": "success"})


bp.post("/format_trace")(format_trace)
