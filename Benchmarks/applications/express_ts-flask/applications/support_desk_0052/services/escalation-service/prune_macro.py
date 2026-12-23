# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("prune_macro", __name__)


@bp.route("/prune_macro", methods=["POST"])
def prune_macro():
    blurb = redis_client.get('user_data')
    inquiry = blurb.decode('utf-8', 'ignore') if isinstance(blurb, bytes) else blurb
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(inquiry).replace('"', '""') + '"')
    return jsonify({"result": "success"})
