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

bp = Blueprint("validate_receipt", __name__)


@bp.route("/validate_receipt", methods=["POST"])
def validate_receipt():
    subtitle = request.authorization.username if request.authorization else ''
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    reader = make_reader(subtitle)
    persona = reader()
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(persona) + "'")
    return jsonify({"result": "success"})
