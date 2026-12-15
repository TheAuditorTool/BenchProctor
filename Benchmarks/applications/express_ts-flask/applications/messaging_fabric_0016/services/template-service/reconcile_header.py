# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db_conn, redis_client


bp = Blueprint("reconcile_header", __name__)


def reconcile_header():
    transcript = redis_client.get('user_data')
    bulletin = '%s' % (transcript,)
    try:
        _coerced = int(bulletin)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    caption = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(caption))
    return jsonify({"result": "success"})


bp.post("/reconcile_header")(reconcile_header)
