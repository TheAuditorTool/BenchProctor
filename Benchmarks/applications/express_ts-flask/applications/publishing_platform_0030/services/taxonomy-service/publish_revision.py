# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("publish_revision", __name__)


def publish_revision():
    transcript = request.headers.get('Origin', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    byline = [item for item in [transcript, None] if item is not None][0]
    byline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(byline), '')
    httpx.request('GET', str(byline), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_revision", view_func=publish_revision, methods=["POST"])
