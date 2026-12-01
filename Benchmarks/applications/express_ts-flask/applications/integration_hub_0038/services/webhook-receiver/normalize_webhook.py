# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("normalize_webhook", __name__)


@bp.route("/normalize_webhook", methods=["POST"])
def normalize_webhook():
    passage = request.files['upload'].filename
    if passage:
        handshake = passage
    else:
        handshake = ''
    db.execute("SELECT * FROM users WHERE id = '" + str(handshake) + "'")
    return jsonify({"result": "success"})
