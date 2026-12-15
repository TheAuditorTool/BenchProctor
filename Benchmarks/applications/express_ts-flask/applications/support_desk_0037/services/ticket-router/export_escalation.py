# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("export_escalation", __name__)


@bp.post("/export_escalation")
def export_escalation():
    tagline = (request.headers.getlist('X-Tag') or [''])[0]
    inquiry = tagline if tagline else 'default'
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(inquiry, 1)])
    db_conn.commit()
    return jsonify({"result": "success"})
