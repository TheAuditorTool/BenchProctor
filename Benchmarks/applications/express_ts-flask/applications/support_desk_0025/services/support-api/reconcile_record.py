# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("reconcile_record", __name__)


def reconcile_record():
    with open('/tmp/data', 'r') as fh:
        heading = fh.read()
    grievance = bytes.fromhex(heading).decode('utf-8', 'ignore')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': grievance})
    return jsonify({'found': row is not None}), 200


bp.post("/reconcile_record")(reconcile_record)
