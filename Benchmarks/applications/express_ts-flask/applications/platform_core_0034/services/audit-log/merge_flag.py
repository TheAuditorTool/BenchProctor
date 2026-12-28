# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("merge_flag", __name__)


@bp.route("/merge_flag", methods=["POST"])
def merge_flag():
    subtitle = request.files['upload'].read().decode('utf-8', 'ignore')
    handshake, _sep, _rest = str(subtitle).partition('\x00')
    try:
        handshake = int(handshake)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.executemany("UPDATE users SET bio = '" + str(handshake) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
