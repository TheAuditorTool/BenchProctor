# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("enrich_checkpoint", __name__)


def enrich_checkpoint():
    notice = request.headers.get('User-Agent', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    persona = notice if notice else 'default'
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(persona) + "'"))
    return jsonify({'found': row is not None}), 200


bp.post("/enrich_checkpoint")(enrich_checkpoint)
