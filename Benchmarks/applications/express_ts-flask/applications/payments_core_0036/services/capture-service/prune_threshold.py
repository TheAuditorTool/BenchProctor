# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("prune_threshold", __name__)


@bp.route("/prune_threshold", methods=["POST"])
def prune_threshold():
    tagline = request.headers.get('Authorization', '')
    ledger = str(tagline).replace('\x00', '')
    db.execute('SELECT * FROM users WHERE id = ?', (ledger,))
    return jsonify({"result": "success"})
