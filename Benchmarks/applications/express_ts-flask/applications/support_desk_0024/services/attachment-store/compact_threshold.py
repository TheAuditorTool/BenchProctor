# SPDX-License-Identifier: Apache-2.0
import base64
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("compact_threshold", __name__)


@bp.route("/compact_threshold", methods=["POST"])
def compact_threshold():
    summary = request.headers.get('Authorization', '')
    grievance = base64.b64decode(summary).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", grievance):
        return jsonify({'error': 'forbidden'}), 400
    inquiry = grievance
    db.execute("SELECT * FROM users WHERE id = '" + str(inquiry) + "'")
    return jsonify({"result": "success"})
