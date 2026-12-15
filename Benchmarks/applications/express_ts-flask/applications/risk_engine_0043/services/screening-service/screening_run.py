# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


bp = Blueprint("run_screening", __name__)


def run_screening():
    phrase = (request.get_json(silent=True) or {}).get("risk_payload", "")
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", phrase):
        return jsonify({'error': 'forbidden'}), 400
    grievance = phrase
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(grievance) + "'")
    return jsonify({"result": "success"})


bp.add_url_rule("/run_screening", view_func=run_screening, methods=["POST"])
