# SPDX-License-Identifier: Apache-2.0
import json
import re
from flask import Blueprint, jsonify
from app_runtime import db, db_conn


bp = Blueprint("collect_policy", __name__)


@bp.route("/collect_policy", methods=["POST"])
def collect_policy():
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    persona = json.loads(subtitle).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", persona):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(persona) + "'")
    return jsonify({"result": "success"})
