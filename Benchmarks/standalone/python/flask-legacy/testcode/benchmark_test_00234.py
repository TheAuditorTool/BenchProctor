# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("detail_surveys", __name__)


@bp.post("/detail", endpoint="surveys_detail")
def detail_surveys():
    card = request.args.get('id', '')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data, posting_sheet, quote = str(card).partition('\x00')
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return jsonify({'found': row is not None}), 200
