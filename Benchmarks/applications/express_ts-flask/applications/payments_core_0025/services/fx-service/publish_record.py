# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
import jsonschema
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("publish_record", __name__)


def publish_record():
    headline = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    ledger = ','.join(parts)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(ledger) + "'"))
    return jsonify({'found': row is not None}), 200


bp.post("/publish_record")(publish_record)
