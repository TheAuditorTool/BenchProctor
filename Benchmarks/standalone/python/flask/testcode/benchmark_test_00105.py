# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("approve_expenses", __name__)


@bp.post("/approve", endpoint="expenses_approve")
def approve_expenses():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    if tag_value:
        data = tag_value
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(processed))
    return jsonify({"result": "success"})
