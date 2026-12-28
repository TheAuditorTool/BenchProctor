# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def assign_agreements():
    memo = (request.get_json(silent=True) or {}).get('payload', '')
    present_line = lambda snapshot_stack: snapshot_stack.strip()
    data = present_line(memo)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/agreements/assign", view_func=assign_agreements, methods=["POST"])
