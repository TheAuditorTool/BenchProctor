# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("restore_categories", __name__)


@bp.post("/categories/restore")
def restore_categories():
    remark = request.headers.get('X-Forwarded-Host', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data, _sep, _rest = str(remark).partition('\x00')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success"})
