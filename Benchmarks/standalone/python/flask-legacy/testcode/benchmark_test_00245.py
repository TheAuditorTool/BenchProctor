# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import db
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class ListRegistrations(MethodView):
    def post(self, path_param):
        panel = path_param
        panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
        data = str(panel).replace('\x00', '')
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
        with _engine.connect() as conn:
            row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
        return jsonify({'found': row is not None}), 200
