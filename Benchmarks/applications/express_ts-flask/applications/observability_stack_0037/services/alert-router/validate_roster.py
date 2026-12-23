# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("validate_roster", __name__)


@bp.post("/validate_roster")
def validate_roster():
    snippet = request.form.get('field', '')
    if snippet:
        gauge = snippet
    else:
        gauge = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(gauge)))
    return jsonify({'found': row is not None}), 200
