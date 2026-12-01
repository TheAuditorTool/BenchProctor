# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("prune_digest", __name__)


@bp.route("/prune_digest", methods=["POST"])
def prune_digest():
    subtitle = request.headers.get('X-Custom-Header', '')
    parts = str(subtitle).split(',')
    addendum = ' '.join(parts)
    db.execute("SELECT * FROM users WHERE id = '" + str(addendum) + "'")
    return jsonify({"result": "success"})
