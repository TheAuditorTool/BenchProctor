# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("render_payout", __name__)


@bp.post("/render_payout")
def render_payout():
    subject = request.authorization.username if request.authorization else ''
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    ledger = ' '.join(str(subject).split())
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': ledger})
    return jsonify({"result": "success"})
