# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("fetch_summary", __name__)


@bp.route("/fetch_summary", methods=["POST"])
def fetch_summary():
    with open('/etc/app/config.json', 'r') as fh:
        paragraph = fh.read()
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    arrears = ','.join(parts)
    db.execute("SELECT * FROM users WHERE id = '" + str(arrears) + "'")
    return jsonify({"result": "success"})
