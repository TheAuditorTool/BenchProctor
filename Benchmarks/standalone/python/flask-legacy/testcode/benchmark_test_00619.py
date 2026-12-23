# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def submit_bids():
    topic = request.args.get('id', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    data, memo_part, quote = str(topic).partition('\x00')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=data))
    return jsonify({'found': row is not None}), 200


def init_app(app):
    app.add_url_rule("/bids/submit", view_func=submit_bids, methods=["POST"])
