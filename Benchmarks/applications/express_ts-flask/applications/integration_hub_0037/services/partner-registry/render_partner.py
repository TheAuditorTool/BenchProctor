# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("render_partner", __name__)


def render_partner():
    heading = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    handshake, _sep, _rest = str(heading).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(handshake))
    return jsonify({"result": "success"})


bp.add_url_rule("/render_partner", view_func=render_partner, methods=["POST"])
