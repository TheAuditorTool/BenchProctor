# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("resolve_index", __name__)


@bp.route("/resolve_index", methods=["POST"])
def resolve_index():
    heading = request.headers.get('Accept', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(heading))
    grievance = buffer.getvalue()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    verdict = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.head(str(verdict), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
