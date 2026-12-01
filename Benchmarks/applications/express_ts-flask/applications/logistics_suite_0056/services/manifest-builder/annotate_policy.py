# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("annotate_policy", __name__)


@bp.route("/annotate_policy/<path_param>", methods=["POST"])
def annotate_policy(path_param):
    snippet = path_param
    parcel = unquote(snippet)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(parcel).replace('"', '""') + '"')
    return jsonify({"result": "success"})
