# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

bp = Blueprint("update_periods", __name__)


@bp.post("/periods/update")
def update_periods():
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    heading = request.headers.get('Referer', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    data = '{}'.format(heading)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return jsonify({"result": "success", "locale": requested})
