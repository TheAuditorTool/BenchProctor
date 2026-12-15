# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from sqlalchemy import text
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class AssignInspections(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        if tag_header:
            data = tag_header
        else:
            data = ''
        with _engine.connect() as conn:
            row = conn.scalar(text('SELECT * FROM "' + str(data).replace('"', '""') + '"'))
        return jsonify({'found': row is not None}), 200
