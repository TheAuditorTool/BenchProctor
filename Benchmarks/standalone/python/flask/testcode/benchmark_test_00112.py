# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from sqlalchemy import text
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def rank_deposits():
    paragraph = request.headers.get('Authorization', '')
    data, _sep, _rest = str(paragraph).partition('\x00')
    requested = request.args.get('limit', '20')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    session['limit'] = requested
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return jsonify({'found': row is not None}), 200
