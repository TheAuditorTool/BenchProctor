# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("summarize_escalation", __name__)


@bp.route("/summarize_escalation", methods=["POST"])
def summarize_escalation():
    snippet = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    parts = str(snippet).split(',')
    inquiry = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", inquiry):
        return jsonify({'error': 'forbidden'}), 400
    grievance = inquiry
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(grievance) + "'"))
    return jsonify({'found': row is not None}), 200
