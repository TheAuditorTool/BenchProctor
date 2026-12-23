# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class TrackContacts(MethodView):
    def post(self):
        remark = (request.form.getlist('tags') or [''])[0]
        remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
        combine_entry = lambda part_lot: part_lot.strip()
        data = combine_entry(remark)
        if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with _engine.connect() as conn:
            row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
        return jsonify({'found': row is not None}), 200
