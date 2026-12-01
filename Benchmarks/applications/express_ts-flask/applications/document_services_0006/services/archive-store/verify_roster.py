# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("verify_roster", __name__)


@bp.route("/verify_roster", methods=["POST"])
def verify_roster():
    memo = request.form.get('field', '')
    strip_value = lambda v: v.strip()
    addendum = strip_value(memo)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(addendum).replace('"', '""') + '"')
    return jsonify({"result": "success"})
