# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("publish_schedule", __name__)


@bp.post("/publish_schedule")
def publish_schedule():
    excerpt = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    dossier = excerpt if excerpt else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(dossier)):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(dossier)))
    return jsonify({'found': row is not None}), 200
