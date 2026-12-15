# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("build_waybill", __name__)


def build_waybill():
    phrase = request.files['upload'].filename
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    parts = str(phrase).split(',')
    consignment = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", consignment):
        return jsonify({'error': 'forbidden'}), 400
    parcel = consignment
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(parcel) + "'")
    return jsonify({"result": "success"})


bp.post("/build_waybill")(build_waybill)
