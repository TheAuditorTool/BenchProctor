# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("rotate_ledger", __name__)


@bp.route("/rotate_ledger", methods=["POST"])
def rotate_ledger():
    notice = (request.headers.getlist('X-Tag') or [''])[0]
    verdict = ' '.join(str(notice).split())
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=verdict))
    return jsonify({'found': row is not None}), 200
