# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from sqlalchemy import text
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("close_balances", __name__)


@bp.post("/close", endpoint="balances_close")
def close_balances():
    remark = request.headers.get('Referer', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = remark if remark else 'default'
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(data)))
    return jsonify({'found': row is not None}), 200
