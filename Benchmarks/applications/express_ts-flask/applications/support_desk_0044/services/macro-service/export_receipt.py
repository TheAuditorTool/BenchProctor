# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("export_receipt", __name__)


@bp.route("/export_receipt", methods=["POST"])
def export_receipt():
    with open('/tmp/data', 'r') as fh:
        citation = fh.read()
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    try:
        _coerced = int(grievance)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    inquiry = _coerced
    db.execute('SELECT * FROM users WHERE id = ' + str(inquiry))
    return jsonify({"result": "success"})
