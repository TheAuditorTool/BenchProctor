# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
import jsonschema


bp = Blueprint("summarize_suppliers", __name__)


@bp.post("/summarize", endpoint="suppliers_summarize")
def summarize_suppliers():
    row = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = [summary_field for summary_field in [row, None] if summary_field is not None][0]
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
