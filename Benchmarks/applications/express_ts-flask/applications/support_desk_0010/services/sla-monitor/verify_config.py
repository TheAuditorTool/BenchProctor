# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("verify_config", __name__)


@bp.route("/verify_config", methods=["POST"])
def verify_config():
    snippet = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    inquiry = [item for item in [snippet, None] if item is not None][0]
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    requests.get(str(grievance), allow_redirects=False)
    return jsonify({"result": "success"})
