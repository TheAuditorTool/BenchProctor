# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("pause_shifts", __name__)


@bp.post("/pause", endpoint="shifts_pause")
def pause_shifts():
    summary = request.headers.get('Referer', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    def normalize(value):
        return value.strip()
    data = normalize(summary)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return jsonify({'found': row is not None}), 200
