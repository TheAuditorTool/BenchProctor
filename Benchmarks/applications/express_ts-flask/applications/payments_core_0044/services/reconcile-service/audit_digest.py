# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


request_state: dict[str, str] = {}

bp = Blueprint("audit_digest", __name__)


@bp.post("/audit_digest")
def audit_digest():
    heading = request.headers.get('Origin', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    request_state['last_input'] = heading
    ledger = request_state['last_input']
    requests.head(str(ledger), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
