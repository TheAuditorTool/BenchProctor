# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("audit_trace", __name__)


def audit_trace():
    tagline = request.files['upload'].read().decode('utf-8', 'ignore')
    strip_value = lambda v: v.strip()
    gauge = strip_value(tagline)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': gauge})
    return jsonify({'found': row is not None}), 200


bp.add_url_rule("/audit_trace", view_func=audit_trace, methods=["POST"])
