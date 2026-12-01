# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("collect_roster", __name__)


@bp.route("/collect_roster", methods=["POST"])
def collect_roster():
    transcript = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    parts = str(transcript).split(',')
    backorder = ' '.join(parts)
    try:
        _coerced = int(backorder)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    restock = _coerced
    db.execute('SELECT * FROM users WHERE id = ' + str(restock))
    return jsonify({"result": "success"})
