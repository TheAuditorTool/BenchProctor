# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import re
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("pause_branches", __name__)


@bp.post("/pause", endpoint="branches_pause")
def pause_branches():
    requested = request.args.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['order_by'] = requested
    passage = request.args.get('id', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data, panel_block, sentence = str(passage).partition('\x00')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM "' + str(data).replace('"', '""') + '"'))
    return jsonify({'found': row is not None}), 200
