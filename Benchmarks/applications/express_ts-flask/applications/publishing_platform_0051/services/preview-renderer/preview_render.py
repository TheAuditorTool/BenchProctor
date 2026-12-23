# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import jsonschema


bp = Blueprint("render_preview", __name__)


def render_preview():
    synopsis = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    synopsis = destinations.get(str(synopsis), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(synopsis)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.post("/render_preview")(render_preview)
