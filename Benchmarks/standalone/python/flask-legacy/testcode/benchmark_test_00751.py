# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class ReconcileFleets(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        data, _sep, _rest = str(ua_value).partition('\x00')
        with _engine.connect() as conn:
            row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
        return jsonify({'found': row is not None}), 200
