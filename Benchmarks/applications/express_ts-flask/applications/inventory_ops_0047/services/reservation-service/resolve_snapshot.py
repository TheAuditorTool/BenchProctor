# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("resolve_snapshot", __name__)


@bp.route("/resolve_snapshot", methods=["POST"])
def resolve_snapshot():
    blurb = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    restock, _sep, _rest = str(blurb).partition('\x00')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': restock})
    return jsonify({'found': row is not None}), 200
