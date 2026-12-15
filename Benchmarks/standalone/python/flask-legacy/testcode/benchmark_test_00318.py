# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("archive_vehicles", __name__)


@bp.post("/vehicles/archive")
def archive_vehicles():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    parts = []
    for token in str(forwarded_host).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (data,))
    return jsonify({"result": "success"})
