# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from sqlalchemy import text
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("prioritize_returns", __name__)


@bp.post("/returns/prioritize")
def prioritize_returns():
    heading = (request.get_json(silent=True) or {}).get('payload', '')
    data = json.loads(heading).get('value', '')
    try:
        data = int(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = ' + str(data)))
    return jsonify({'found': row is not None}), 200
