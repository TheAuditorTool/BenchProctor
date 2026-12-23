# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("rank_positions", __name__)


@bp.post("/rank", endpoint="positions_rank")
def rank_positions():
    subject = request.files['upload'].read().decode('utf-8', 'ignore')
    def recast_row(extent_strip):
        return extent_strip.strip()
    data = recast_row(subject)
    requested = request.args.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success", "tab": requested})
