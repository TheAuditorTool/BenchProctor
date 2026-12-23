# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("load_report", __name__)


def load_report():
    snippet = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    restock = snippet if snippet else 'default'
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': restock})
    return jsonify({"result": "success"})


bp.add_url_rule("/load_report", view_func=load_report, methods=["POST"])
