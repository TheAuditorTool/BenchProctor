# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("attach_asset", __name__)


@bp.post("/attach_asset")
def attach_asset():
    phrase = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (phrase,))
    return jsonify({"result": "success"})
