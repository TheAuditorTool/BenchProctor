# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
import jsonschema
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("issue_refund", __name__)


@bp.route("/issue_refund", methods=["POST"])
def issue_refund():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    _request_doc = {'value': dunning}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    dunning = _request_doc['value']
    try:
        dunning = int(dunning)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = ' + str(dunning)))
    return jsonify({'found': row is not None}), 200
