# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("summarize_kits", __name__)


@bp.post("/kits/summarize/<path:path_param>")
def summarize_kits(path_param):
    detail = path_param
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    data = str(detail).replace('\x00', '')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=data))
    return jsonify({'found': row is not None}), 200
