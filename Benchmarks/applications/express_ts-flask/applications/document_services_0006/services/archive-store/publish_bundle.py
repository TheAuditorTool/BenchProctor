# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import httpx
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("publish_bundle", __name__)


def publish_bundle():
    memo = request.form.get('multipart_field', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    addendum = unquote(memo)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    addendum = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    httpx.request('GET', str(addendum), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_bundle", view_func=publish_bundle, methods=["POST"])
