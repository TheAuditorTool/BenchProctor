# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("reconcile_snapshot", __name__)


@bp.route("/reconcile_snapshot/<path:path_param>", methods=["POST"])
def reconcile_snapshot(path_param):
    blurb = path_param
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(blurb) + "'"))
    return jsonify({'found': row is not None}), 200
