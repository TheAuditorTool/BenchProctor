# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import json
import urllib.parse
import jsonschema


bp = Blueprint("rotate_profile", __name__)


def rotate_profile():
    caption = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    try:
        remittance = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        remittance = caption
    dunning = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(remittance), '')
    httpx.request('GET', str(dunning), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_profile", view_func=rotate_profile, methods=["POST"])
