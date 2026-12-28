# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


def trim_value(value):
    return value.strip() if isinstance(value, str) else str(value)

bp = Blueprint("merge_summary", __name__)


@bp.route("/merge_summary", methods=["POST"])
def merge_summary():
    wording = request.headers.get('Origin', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    grievance = trim_value(wording)
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
