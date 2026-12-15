# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("publish_ledger", __name__)


def publish_ledger():
    excerpt = (request.form.getlist('tags') or [''])[0]
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    reader = make_reader(excerpt)
    summary = reader()
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(summary) + "'"))
    return jsonify({'found': row is not None}), 200


bp.post("/publish_ledger")(publish_ledger)
