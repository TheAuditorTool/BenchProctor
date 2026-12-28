# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("estimate_contacts", __name__)


@bp.post("/estimate", endpoint="contacts_estimate")
def estimate_contacts():
    notice = request.headers.get('Authorization', '')
    data, _sep, _rest = str(notice).partition('\x00')
    db_conn.execute('SELECT * FROM users WHERE id = ?', (data,))
    return jsonify({"result": "success"})
