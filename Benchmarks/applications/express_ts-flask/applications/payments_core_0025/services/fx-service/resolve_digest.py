# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
from app_runtime import db_conn


bp = Blueprint("resolve_digest", __name__)


def resolve_digest():
    headline = os.environ.get('PAYMENTS_INPUT_0025', '')
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    ledger = ','.join(parts)
    try:
        ledger = int(ledger)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(ledger), [()])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/resolve_digest")(resolve_digest)
