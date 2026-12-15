# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("summarize_batch", __name__)


def summarize_batch():
    excerpt = request.headers.get('Referer', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    persona = excerpt if excerpt else 'default'
    try:
        _coerced = int(persona)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    wording = _coerced
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(wording))
    return jsonify({"result": "success"})


bp.post("/summarize_batch")(summarize_batch)
