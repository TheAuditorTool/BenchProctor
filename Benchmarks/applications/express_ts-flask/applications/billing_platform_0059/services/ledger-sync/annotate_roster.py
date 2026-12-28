# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("annotate_roster", __name__)


@bp.route("/annotate_roster", methods=["POST"])
def annotate_roster():
    wording = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    parts = []
    for token in str(wording).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(remittance) + "'")
    return jsonify({"result": "success"})
