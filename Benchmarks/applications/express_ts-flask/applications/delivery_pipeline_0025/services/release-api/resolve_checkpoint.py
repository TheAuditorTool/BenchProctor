# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("resolve_checkpoint", __name__)


@bp.route("/resolve_checkpoint", methods=["POST"])
def resolve_checkpoint():
    note = request.headers.get('Authorization', '')
    footnote = bytes.fromhex(note).decode('utf-8', 'ignore')
    try:
        _coerced = int(footnote)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    preface = _coerced
    db.execute('SELECT * FROM users WHERE id = ' + str(preface))
    return jsonify({"result": "success"})
