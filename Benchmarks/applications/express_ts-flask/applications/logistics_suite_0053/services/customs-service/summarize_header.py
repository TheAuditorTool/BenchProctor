# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("summarize_header", __name__)


def summarize_header():
    heading = request.headers.get('User-Agent', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    def normalize(value):
        return value.strip()
    parcel = normalize(heading)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (parcel,))
    return jsonify({"result": "success"})


bp.post("/summarize_header")(summarize_header)
