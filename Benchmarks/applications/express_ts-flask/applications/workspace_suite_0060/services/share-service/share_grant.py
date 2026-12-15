# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("grant_share", __name__)


@bp.post("/grant_share")
def grant_share():
    preface = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    db_conn.executemany("UPDATE users SET bio = '" + str(preface) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
