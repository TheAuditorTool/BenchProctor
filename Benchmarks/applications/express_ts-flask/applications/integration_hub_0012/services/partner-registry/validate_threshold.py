# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("validate_threshold", __name__)


@bp.route("/validate_threshold", methods=["POST"])
def validate_threshold():
    subtitle = request.headers.get('X-Custom-Header', '')
    handshake = ' '.join(str(subtitle).split())
    try:
        _coerced = int(handshake)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    memo = _coerced
    db.execute('SELECT * FROM users WHERE id = ' + str(memo))
    return jsonify({"result": "success"})
