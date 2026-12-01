# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("resolve_message", __name__)


@bp.route("/resolve_message/<path_param>", methods=["POST"])
def resolve_message(path_param):
    caption = path_param
    db.execute("SELECT * FROM users WHERE id = '" + str(caption) + "'")
    return jsonify({"result": "success"})
