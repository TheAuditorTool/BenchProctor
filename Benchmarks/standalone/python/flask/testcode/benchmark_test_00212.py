# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class LockPrograms(MethodView):
    def post(self):
        heading = request.form.get('field', '')
        data, _sep, _rest = str(heading).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
        with _engine.connect() as conn:
            conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(data))
        return jsonify({"result": "success"})
