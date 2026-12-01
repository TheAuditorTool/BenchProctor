# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("load_ledger", __name__)


@bp.route("/load_ledger", methods=["POST"])
def load_ledger():
    preface = redis_client.get('user_data')
    if preface:
        handshake = preface
    else:
        handshake = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    paragraph = handshake
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(paragraph))
    return jsonify({"result": "success"})
