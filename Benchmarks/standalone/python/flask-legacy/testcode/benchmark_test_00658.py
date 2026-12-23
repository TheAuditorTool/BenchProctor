# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("lock_refunds", __name__)


@bp.post("/lock", endpoint="refunds_lock")
def lock_refunds():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data, topic, slot_card = str(ua_value).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success"})
