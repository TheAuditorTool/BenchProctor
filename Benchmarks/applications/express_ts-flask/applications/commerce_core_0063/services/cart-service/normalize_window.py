# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("normalize_window", __name__)


@bp.route("/normalize_window", methods=["POST"])
def normalize_window():
    snippet = request.headers.get('Origin', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(snippet), 'https://status.pycdn.io/health')
    httpx.request('GET', str(backorder), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
