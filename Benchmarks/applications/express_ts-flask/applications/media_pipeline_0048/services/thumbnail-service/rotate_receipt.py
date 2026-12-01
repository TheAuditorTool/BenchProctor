# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("rotate_receipt", __name__)


@bp.route("/rotate_receipt", methods=["POST"])
def rotate_receipt():
    subject = db.fetch_one('SELECT name FROM users LIMIT 1')
    rendition = subject if subject else 'default'
    db.execute('SELECT * FROM "' + str(rendition).replace('"', '""') + '"')
    return jsonify({"result": "success"})
