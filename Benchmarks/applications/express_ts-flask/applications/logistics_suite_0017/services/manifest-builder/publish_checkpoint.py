# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("publish_checkpoint", __name__)


@bp.route("/publish_checkpoint", methods=["POST"])
def publish_checkpoint():
    heading = request.form.get('field', '')
    parcel = unquote(heading)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(parcel) + "'")
    return jsonify({"result": "success"})
