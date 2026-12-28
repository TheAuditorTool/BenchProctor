# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("pin_deliveries", __name__)


@bp.post("/deliveries/pin")
def pin_deliveries():
    notice = request.headers.get('X-Forwarded-Host', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data, _sep, _rest = str(notice).partition('\x00')
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return jsonify({"result": "success"})
