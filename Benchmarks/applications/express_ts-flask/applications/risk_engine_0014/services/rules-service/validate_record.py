# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("validate_record", __name__)


@bp.post("/validate_record")
def validate_record():
    summary = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(summary).split(',')
    grievance = ' '.join(parts)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(grievance) + "'"))
    return jsonify({'found': row is not None}), 200
