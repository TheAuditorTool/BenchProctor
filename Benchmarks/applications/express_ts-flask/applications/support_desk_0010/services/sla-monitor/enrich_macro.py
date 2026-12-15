# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db, db_conn


bp = Blueprint("enrich_macro", __name__)


@bp.route("/enrich_macro", methods=["POST"])
def enrich_macro():
    snippet = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    inquiry = snippet if snippet else 'default'
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(inquiry) + "'")
    return jsonify({"result": "success"})
