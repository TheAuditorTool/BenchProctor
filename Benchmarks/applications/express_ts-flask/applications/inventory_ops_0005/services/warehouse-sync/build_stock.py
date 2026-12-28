# SPDX-License-Identifier: Apache-2.0
import json
import re
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("build_stock", __name__)


def build_stock():
    remark = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    restock = json.loads(remark).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", restock):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(restock) + "'"))
    return jsonify({'found': row is not None}), 200


bp.add_url_rule("/build_stock", view_func=build_stock, methods=["POST"])
