# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("prune_profile", __name__)


@bp.post("/prune_profile")
def prune_profile():
    note = (request.get_json(silent=True) or {}).get('payload', '')
    if note:
        dossier = note
    else:
        dossier = ''
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(dossier) + "'"))
    return jsonify({'found': row is not None}), 200
