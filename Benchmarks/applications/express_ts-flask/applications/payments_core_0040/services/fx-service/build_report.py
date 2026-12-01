# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("build_report", __name__)


@bp.route("/build_report", methods=["POST"])
def build_report():
    note = request.get_data(as_text=True)
    ledger = note if note else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", ledger):
        return jsonify({'error': 'forbidden'}), 400
    disbursement = ledger
    db.execute("SELECT * FROM users WHERE id = '" + str(disbursement) + "'")
    return jsonify({"result": "success"})
