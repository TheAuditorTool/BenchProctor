# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("resolve_digest", __name__)


def resolve_digest():
    citation = (request.form.getlist('tags') or [''])[0]
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    rendition = '%s' % (citation,)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", rendition):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(rendition) + "'"))
    return jsonify({'found': row is not None}), 200


bp.add_url_rule("/resolve_digest", view_func=resolve_digest, methods=["POST"])
