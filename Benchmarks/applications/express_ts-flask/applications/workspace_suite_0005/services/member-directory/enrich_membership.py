# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("enrich_membership", __name__)


@bp.route("/enrich_membership", methods=["POST"])
def enrich_membership():
    with open('/tmp/data', 'r') as fh:
        citation = fh.read()
    snippet = citation.decode('utf-8', 'ignore') if isinstance(citation, bytes) else citation
    try:
        _coerced = int(snippet)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    caption = _coerced
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(caption))
    return jsonify({"result": "success"})
