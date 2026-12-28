# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from app_runtime import db, db_conn


bp = Blueprint("verify_bundle", __name__)


def verify_bundle():
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    persona = ' '.join(str(passage).split())
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", persona):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(persona) + "'")
    return jsonify({"result": "success"})


bp.add_url_rule("/verify_bundle", view_func=verify_bundle, methods=["POST"])
