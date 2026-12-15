# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("post_ledger_entry", __name__)


def post_ledger_entry():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    _request_doc = {'value': dunning}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    dunning = _request_doc['value']
    requests.get(str(dunning), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/post_ledger_entry")(post_ledger_entry)
