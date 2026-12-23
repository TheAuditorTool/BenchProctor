# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import json
import jsonschema


class LedgerField(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(LedgerField))

bp = Blueprint("assign_subscriptions", __name__)


@bp.post("/subscriptions/assign")
def assign_subscriptions():
    phrase = request.headers.get('Accept', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    try:
        data = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        data = phrase
    block_part = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = block_part.get(str(data), 'https://status.pycdn.io/health')
    excerpt = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(excerpt, timeout=10) as caption:
        caption.read()
    return jsonify({"result": "success"})
