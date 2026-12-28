# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("verify_statement", __name__)


@bp.post("/verify_statement")
def verify_statement():
    memo = request.authorization.username if request.authorization else ''
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    remittance = memo if memo else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", remittance):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(remittance) + "'"))
    return jsonify({'found': row is not None}), 200
