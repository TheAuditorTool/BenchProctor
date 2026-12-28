# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("export_dunning", __name__)


def export_dunning():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    if paragraph:
        remittance = paragraph
    else:
        remittance = ''
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(remittance, 1)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/export_dunning")(export_dunning)
