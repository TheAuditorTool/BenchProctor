# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("roll_digest", __name__)


@bp.route("/roll_digest", methods=["POST"])
def roll_digest():
    tagline = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(tagline)):
        return jsonify({'error': 'forbidden'}), 400
    passage = tagline
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(passage))
    return jsonify({"result": "success"})
