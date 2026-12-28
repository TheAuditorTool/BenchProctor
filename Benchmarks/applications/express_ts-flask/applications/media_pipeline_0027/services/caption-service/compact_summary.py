# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("compact_summary", __name__)


def compact_summary():
    subject = request.headers.get('Authorization', '')
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    try:
        montage = int(montage)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.executemany("UPDATE users SET bio = '" + str(montage) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_summary", view_func=compact_summary, methods=["POST"])
