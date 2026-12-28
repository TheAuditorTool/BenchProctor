# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("run_screening", __name__)


def run_screening():
    caption = (request.get_json(silent=True) or {}).get("risk_payload", "")
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': caption})
    return jsonify({"result": "success"})


bp.add_url_rule("/run_screening", view_func=run_screening, methods=["POST"])
