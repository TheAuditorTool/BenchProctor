# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("audit_allocation", __name__)


@bp.post("/audit_allocation")
def audit_allocation():
    snippet = request.authorization.username if request.authorization else ''
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': snippet})
    return jsonify({"result": "success"})
