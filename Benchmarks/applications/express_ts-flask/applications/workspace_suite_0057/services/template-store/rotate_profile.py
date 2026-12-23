# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, jsonify
from app_runtime import db_conn


bp = Blueprint("rotate_profile", __name__)


@bp.route("/rotate_profile", methods=["POST"])
def rotate_profile():
    with open('/tmp/data', 'r') as fh:
        note = fh.read()
    summary = base64.b64decode(note).decode('utf-8', 'ignore')
    try:
        summary = int(summary)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(summary), [()])
    db_conn.commit()
    return jsonify({"result": "success"})
