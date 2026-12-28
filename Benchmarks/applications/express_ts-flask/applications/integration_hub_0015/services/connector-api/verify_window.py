# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("verify_window", __name__)


@bp.post("/verify_window")
def verify_window():
    note = request.headers.get('Referer', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    parts = str(note).split(',')
    handshake = ' '.join(parts)
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.post(str(handshake), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
