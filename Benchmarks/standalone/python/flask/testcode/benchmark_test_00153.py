# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class TallyClaims(MethodView):
    def post(self):
        memo = (request.get_json(silent=True) or {}).get('payload', '')
        resolve_entry = lambda part_line: part_line.strip()
        data = resolve_entry(memo)
        if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
        with _engine.connect() as conn:
            conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(data))
        return jsonify({"result": "success"})
