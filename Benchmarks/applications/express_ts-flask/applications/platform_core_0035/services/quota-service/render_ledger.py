# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import json
import urllib.parse
import jsonschema


bp = Blueprint("render_ledger", __name__)


def render_ledger():
    subject = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    try:
        persona = json.loads(subject).get('value', subject)
    except (json.JSONDecodeError, AttributeError):
        persona = subject
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    httpx.request('GET', str(handshake), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/render_ledger", view_func=render_ledger, methods=["POST"])
