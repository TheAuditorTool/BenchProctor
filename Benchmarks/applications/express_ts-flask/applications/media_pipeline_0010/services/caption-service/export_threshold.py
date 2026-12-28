# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("export_threshold", __name__)


def export_threshold():
    phrase = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.post(str(rendition), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/export_threshold")(export_threshold)
