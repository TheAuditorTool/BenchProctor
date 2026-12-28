# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, request, jsonify
import re
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("enrich_order", __name__)


@bp.route("/enrich_order", methods=["POST"])
def enrich_order():
    transcript = request.headers.get('Authorization', '')
    backorder = base64.b64decode(transcript).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(backorder))
    return jsonify({"result": "success"})
