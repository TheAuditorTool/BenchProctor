# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
import os
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("split_reservations", __name__)


@bp.post("/split", endpoint="reservations_split")
def split_reservations():
    sentence = (request.get_json(silent=True) or {}).get('payload', '')
    reader = make_reader(sentence)
    data = reader()
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': data})
    return jsonify({'found': row is not None}), 200
