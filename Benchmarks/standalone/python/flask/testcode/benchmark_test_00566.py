# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def extend_timesheets():
    detail = request.form.get('field', '')
    data, _sep, _rest = str(detail).partition('\x00')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success"})
