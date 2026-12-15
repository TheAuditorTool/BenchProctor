# SPDX-License-Identifier: Apache-2.0
import base64
import re
from flask import Blueprint, jsonify
from app_runtime import db, db_conn


bp = Blueprint("compact_summary", __name__)


def compact_summary():
    notice = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    verdict = base64.b64decode(notice).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", verdict):
        return jsonify({'error': 'forbidden'}), 400
    grievance = verdict
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(grievance) + "'")
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_summary", view_func=compact_summary, methods=["POST"])
