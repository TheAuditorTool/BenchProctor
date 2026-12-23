# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("format_label", __name__)


def format_label():
    caption = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(caption) + "'")
    return jsonify({"result": "success"})


bp.post("/format_label")(format_label)
