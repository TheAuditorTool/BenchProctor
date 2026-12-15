# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


bp = Blueprint("summarize_promotion", __name__)


@bp.route("/summarize_promotion", methods=["POST"])
def summarize_promotion():
    snippet = request.get_data(as_text=True)
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    voucher = ','.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(voucher) + "'")
    return jsonify({"result": "success"})
