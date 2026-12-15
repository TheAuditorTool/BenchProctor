# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("apply_template", __name__)


def apply_template():
    caption = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(caption) + "'")
    return jsonify({"result": "success"})


bp.add_url_rule("/apply_template", view_func=apply_template, methods=["POST"])
