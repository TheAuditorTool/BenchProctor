# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("fetch_batch", __name__)


@bp.post("/fetch_batch")
def fetch_batch():
    heading = request.authorization.username if request.authorization else ''
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    ledger, _sep, _rest = str(heading).partition('\x00')
    try:
        _coerced = int(ledger)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    disbursement = _coerced
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(disbursement), [()])
    db_conn.commit()
    return jsonify({"result": "success"})
