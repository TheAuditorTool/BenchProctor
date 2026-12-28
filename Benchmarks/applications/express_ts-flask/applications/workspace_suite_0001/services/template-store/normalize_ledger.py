# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("normalize_ledger", __name__)


@bp.route("/normalize_ledger", methods=["POST"])
def normalize_ledger():
    passage = request.headers.get('Origin', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    if passage:
        heading = passage
    else:
        heading = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    heading = destinations.get(str(heading), 'https://status.pycdn.io/health')
    requests.post(str(heading), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
