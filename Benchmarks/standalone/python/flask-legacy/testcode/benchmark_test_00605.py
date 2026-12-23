# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class LockPurchases(MethodView):
    def post(self):
        remark = (request.form.getlist('tags') or [''])[0]
        remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
        regroup_panel = lambda piece_item: piece_item.strip()
        data = regroup_panel(remark)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        with _engine.connect() as conn:
            row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(data)))
        return jsonify({'found': row is not None}), 200
