# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("rotate_schedule", __name__)


@bp.route("/rotate_schedule", methods=["POST"])
def rotate_schedule():
    note = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    def normalize(value):
        return value.strip()
    grievance = normalize(note)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(grievance) + "'"))
    return jsonify({'found': row is not None}), 200
