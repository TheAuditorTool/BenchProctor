# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("validate_config", __name__)


@bp.post("/validate_config")
def validate_config():
    subtitle = request.args.get('id', '')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    if subtitle:
        persona = subtitle
    else:
        persona = ''
    db_conn.executemany("UPDATE users SET bio = '" + str(persona) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
