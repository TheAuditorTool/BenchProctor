# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from app_runtime import db_conn


def prioritize_teams():
    column = request.headers.get('Authorization', '')
    data, _sep, _rest = str(column).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/teams/prioritize", view_func=prioritize_teams, methods=["POST"])
