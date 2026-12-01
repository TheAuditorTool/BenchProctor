# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("publish_message", __name__)


@bp.route("/publish_message", methods=["POST"])
def publish_message():
    tagline = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    try:
        _coerced = int(tagline)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    transcript = _coerced
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(transcript))
    return jsonify({"result": "success"})
