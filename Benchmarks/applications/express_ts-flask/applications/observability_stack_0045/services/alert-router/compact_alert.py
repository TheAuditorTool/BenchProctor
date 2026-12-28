# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("compact_alert", __name__)


def compact_alert():
    heading = redis_client.get('user_data')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", heading):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(heading) + "'")
    return jsonify({"result": "success"})


bp.post("/compact_alert")(compact_alert)
