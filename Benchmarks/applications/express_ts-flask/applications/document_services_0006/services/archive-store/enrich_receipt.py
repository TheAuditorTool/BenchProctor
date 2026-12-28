# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("enrich_receipt", __name__)


def enrich_receipt():
    memo = request.files['upload'].read().decode('utf-8', 'ignore')
    if memo:
        addendum = memo
    else:
        addendum = ''
    try:
        addendum = int(addendum)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(addendum) + "'")
    return jsonify({"result": "success"})


bp.add_url_rule("/enrich_receipt", view_func=enrich_receipt, methods=["POST"])
