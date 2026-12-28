# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("plan_periods", __name__)


@bp.post("/plan/<path:path_param>", endpoint="periods_plan")
def plan_periods(path_param):
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(path_value)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success", "locale": requested})
