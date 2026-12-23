# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("render_checkpoint", __name__)


def render_checkpoint():
    synopsis = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    handshake, _sep, _rest = str(synopsis).partition('\x00')
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    with httpx.Client(base_url=str(handshake), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/render_checkpoint", view_func=render_checkpoint, methods=["POST"])
