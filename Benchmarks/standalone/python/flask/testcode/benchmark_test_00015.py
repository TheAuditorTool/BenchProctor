# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from sqlalchemy import text
import os
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class NotifyProposals(MethodView):
    def post(self):
        caption = (request.get_json(silent=True) or {}).get('payload', '')
        reader = make_reader(caption)
        data = reader()
        if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with _engine.connect() as conn:
            row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
        return jsonify({'found': row is not None}), 200
