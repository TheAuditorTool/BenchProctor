# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("build_header", __name__)


@bp.route("/build_header", methods=["POST"])
def build_header():
    note = request.cookies.get('session_token', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    grievance, _sep, _rest = str(note).partition('\x00')
    try:
        grievance = int(grievance)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(grievance) + "'")
    return jsonify({"result": "success"})
