# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("summarize_snapshot", __name__)


def summarize_snapshot():
    subject = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    strip_value = lambda v: v.strip()
    persona = strip_value(subject)
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(persona), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/summarize_snapshot")(summarize_snapshot)
