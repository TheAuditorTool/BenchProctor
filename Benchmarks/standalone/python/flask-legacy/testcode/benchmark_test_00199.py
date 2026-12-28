# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def submit_grants(path_param):
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(path_value)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success", "locale": requested})


def init_app(app):
    app.add_url_rule("/grants/submit/<path:path_param>", view_func=submit_grants, methods=["POST"])
