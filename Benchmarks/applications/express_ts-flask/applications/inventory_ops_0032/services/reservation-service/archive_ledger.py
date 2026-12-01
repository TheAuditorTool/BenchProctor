# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("archive_ledger", __name__)


@bp.route("/archive_ledger", methods=["POST"])
def archive_ledger():
    preface = request.headers.get('Referer', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(preface)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", backorder):
        return jsonify({'error': 'forbidden'}), 400
    restock = backorder
    db.execute("SELECT * FROM users WHERE id = '" + str(restock) + "'")
    return jsonify({"result": "success"})
