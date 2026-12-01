# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("collect_report", __name__)


@bp.route("/collect_report", methods=["POST"])
def collect_report():
    caption = request.headers.get('Authorization', '')
    gauge = bytes.fromhex(caption).decode('utf-8', 'ignore')
    db.execute("SELECT * FROM users WHERE id = '" + str(gauge) + "'")
    return jsonify({"result": "success"})
