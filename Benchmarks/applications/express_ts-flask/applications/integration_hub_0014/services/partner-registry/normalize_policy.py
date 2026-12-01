# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("normalize_policy", __name__)


@bp.route("/normalize_policy", methods=["POST"])
def normalize_policy():
    excerpt = request.headers.get('X-Custom-Header', '')
    handshake, _sep, _rest = str(excerpt).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    wording = handshake
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(wording) + "'")
    return jsonify({"result": "success"})
