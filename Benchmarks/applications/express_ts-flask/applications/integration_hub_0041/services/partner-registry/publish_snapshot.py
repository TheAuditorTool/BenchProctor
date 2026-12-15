# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("publish_snapshot", __name__)


@bp.post("/publish_snapshot")
def publish_snapshot():
    synopsis = request.files['upload'].read().decode('utf-8', 'ignore')
    db_conn.executemany("UPDATE users SET bio = '" + str(synopsis) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
