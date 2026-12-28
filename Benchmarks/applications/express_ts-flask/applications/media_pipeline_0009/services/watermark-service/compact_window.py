# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("compact_window", __name__)


def compact_window():
    tagline = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': tagline}
    rendition = options['value']
    with httpx.Client(base_url=str(rendition), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_window", view_func=compact_window, methods=["POST"])
