# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def reassign_guests():
    column = request.headers.get('Referer', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    def normalize(value):
        return value.strip()
    data = normalize(column)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': data})
    return jsonify({'found': row is not None}), 200


def init_app(app):
    app.add_url_rule("/guests/reassign", view_func=reassign_guests, methods=["POST"])
