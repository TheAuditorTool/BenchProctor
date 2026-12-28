# SPDX-License-Identifier: Apache-2.0
import re
from flask import jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def price_categories(path_param):
    memo = path_param
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = str(memo).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return jsonify({'found': row is not None}), 200


def init_app(app):
    app.add_url_rule("/categories/price/<path:path_param>", view_func=price_categories, methods=["POST"])
