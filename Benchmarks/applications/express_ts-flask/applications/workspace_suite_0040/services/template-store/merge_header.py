# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("merge_header", __name__)


def merge_header():
    snippet = redis_client.get('user_data')
    note = snippet.decode('utf-8', 'ignore') if isinstance(snippet, bytes) else snippet
    try:
        _coerced = int(note)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    citation = _coerced
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(citation))
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_header", view_func=merge_header, methods=["POST"])
