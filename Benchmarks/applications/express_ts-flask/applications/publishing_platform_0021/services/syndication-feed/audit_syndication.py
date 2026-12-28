# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("audit_syndication", __name__)


def audit_syndication():
    preface = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    byline = str(preface).replace('\x00', '')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM "' + str(byline).replace('"', '""') + '"'))
    return jsonify({'found': row is not None}), 200


bp.post("/audit_syndication")(audit_syndication)
