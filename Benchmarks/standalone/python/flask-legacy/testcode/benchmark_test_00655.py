# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("merge_positions", __name__)


@bp.post("/positions/merge/<path:path_param>")
def merge_positions(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    if path_value:
        data = path_value
    else:
        data = ''
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
