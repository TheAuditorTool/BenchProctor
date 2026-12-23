# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("fetch_threshold", __name__)


@bp.post("/fetch_threshold")
def fetch_threshold():
    phrase = request.headers.get('Origin', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    requests.post(str(bulletin), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
