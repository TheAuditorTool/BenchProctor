# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("merge_bundle", __name__)


@bp.route("/merge_bundle", methods=["POST"])
def merge_bundle():
    citation = request.get_data(as_text=True)
    reader = make_reader(citation)
    backorder = reader()
    try:
        _coerced = int(backorder)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    restock = _coerced
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(restock))
    return jsonify({"result": "success"})
