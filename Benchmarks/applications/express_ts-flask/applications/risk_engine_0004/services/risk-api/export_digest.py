# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db_conn


bp = Blueprint("export_digest", __name__)


def export_digest():
    with open('/etc/app/config.json', 'r') as fh:
        subtitle = fh.read()
    grievance = str(subtitle).replace('\x00', '')
    db_conn.execute('SELECT * FROM users WHERE id = ?', (grievance,))
    return jsonify({"result": "success"})


bp.add_url_rule("/export_digest", view_func=export_digest, methods=["POST"])
