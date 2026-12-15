# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("render_config", __name__)


@bp.post("/render_config")
def render_config():
    headline = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    disbursement = str(headline).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", disbursement):
        return jsonify({'error': 'forbidden'}), 400
    ledger = disbursement
    db_conn.executemany("UPDATE users SET bio = '" + str(ledger) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
