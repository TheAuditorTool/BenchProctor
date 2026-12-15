# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("verify_digest", __name__)


def verify_digest():
    with open('/etc/app/config.json', 'r') as fh:
        footnote = fh.read()
    reader = make_reader(footnote)
    remittance = reader()
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': remittance})
    return jsonify({'found': row is not None}), 200


bp.post("/verify_digest")(verify_digest)
