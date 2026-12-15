# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("verify_ledger", __name__)


def verify_ledger():
    notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    if notice:
        restock = notice
    else:
        restock = ''
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM "' + str(restock).replace('"', '""') + '"'))
    return jsonify({'found': row is not None}), 200


bp.post("/verify_ledger")(verify_ledger)
