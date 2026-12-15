# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("load_batch", __name__)


def load_batch():
    passage = os.environ.get('SUPPORT_INPUT_0004', '')
    def normalize(value):
        return value.strip()
    grievance = normalize(passage)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM "' + str(grievance).replace('"', '""') + '"'))
    return jsonify({'found': row is not None}), 200


bp.post("/load_batch")(load_batch)
