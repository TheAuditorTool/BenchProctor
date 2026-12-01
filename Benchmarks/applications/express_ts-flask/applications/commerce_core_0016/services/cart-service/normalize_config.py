# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("normalize_config", __name__)


@bp.route("/normalize_config", methods=["POST"])
def normalize_config():
    heading = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    voucher = ' '.join(str(heading).split())
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (voucher,))
    return jsonify({"result": "success"})
