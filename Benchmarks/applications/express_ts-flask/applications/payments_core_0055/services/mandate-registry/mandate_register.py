# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("register_mandate", __name__)


def register_mandate():
    ledger = (request.get_json(silent=True) or {}).get("payments_payload", "")
    _request_doc = {'value': ledger}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ledger = _request_doc['value']
    requests.get(str(ledger), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/register_mandate")(register_mandate)
