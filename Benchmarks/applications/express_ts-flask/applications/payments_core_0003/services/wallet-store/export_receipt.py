# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("export_receipt", __name__)


def export_receipt():
    notice = request.headers.get('X-Forwarded-Host', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    remittance, _sep, _rest = str(notice).partition('\x00')
    db_conn.executemany("UPDATE users SET bio = '" + str(remittance) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/export_receipt")(export_receipt)
