# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("export_checkpoint", __name__)


@bp.post("/export_checkpoint")
def export_checkpoint():
    phrase = request.headers.get('Authorization', '')
    parcel = str(phrase).replace('\x00', '')
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(parcel) + "'"))
    return jsonify({'found': row is not None}), 200
