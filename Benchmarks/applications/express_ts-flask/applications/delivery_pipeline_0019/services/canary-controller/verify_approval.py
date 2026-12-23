# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("verify_approval", __name__)


@bp.route("/verify_approval", methods=["POST"])
def verify_approval():
    memo = (request.get_json(silent=True) or {}).get('payload', '')
    subject = str(memo).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", subject):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(subject) + "'")
    return jsonify({"result": "success"})
