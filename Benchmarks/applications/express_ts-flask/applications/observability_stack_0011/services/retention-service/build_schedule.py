# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("build_schedule", __name__)


@bp.route("/build_schedule", methods=["POST"])
def build_schedule():
    caption = db.fetch_one('SELECT name FROM users LIMIT 1')
    parts = str(caption).split(',')
    gauge = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return jsonify({'error': 'forbidden'}), 400
    cohort = gauge
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(cohort))
    return jsonify({"result": "success"})
