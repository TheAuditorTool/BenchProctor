# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from sqlalchemy import text
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def detail_events():
    passage = (request.get_json(silent=True) or {}).get('payload', '')
    data = json.loads(passage).get('value', '')
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return jsonify({'found': row is not None}), 200


def init_app(app):
    app.add_url_rule("/events/detail", view_func=detail_events, methods=["POST"])
