# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("prune_invoice", __name__)


@bp.route("/prune_invoice", methods=["POST"])
def prune_invoice():
    wording = request.headers.get('Referer', '')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    remittance, _sep, _rest = str(wording).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", remittance):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(remittance) + "'"))
    return jsonify({'found': row is not None}), 200
