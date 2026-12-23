# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def restore_articles():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = '%s' % str(ua_value)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/articles/restore", view_func=restore_articles, methods=["POST"])
