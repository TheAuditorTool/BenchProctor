# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("normalize_receipt", __name__)


@bp.route("/normalize_receipt", methods=["POST"])
def normalize_receipt():
    footnote = db.fetch_one('SELECT text FROM comments LIMIT 1')
    bulletin = footnote if footnote else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", bulletin):
        return jsonify({'error': 'forbidden'}), 400
    memo = bulletin
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(memo) + "'")
    return jsonify({"result": "success"})
