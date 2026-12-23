# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("archive_report", __name__)


@bp.route("/archive_report", methods=["POST"])
def archive_report():
    caption = request.headers.get('Accept', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    restock = str(caption).replace('\x00', '')
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(restock) + "'"))
    return jsonify({'found': row is not None}), 200
