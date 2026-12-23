# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("fetch_profile", __name__)


def fetch_profile():
    blurb = request.headers.get('Authorization', '')
    handshake = ' '.join(str(blurb).split())
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM "' + str(handshake).replace('"', '""') + '"'))
    return jsonify({'found': row is not None}), 200


bp.add_url_rule("/fetch_profile", view_func=fetch_profile, methods=["POST"])
