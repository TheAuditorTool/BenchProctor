# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("format_batch", __name__)


def format_batch():
    wording = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    ledger = wording if wording else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    ledger = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(ledger)).hostname, 80))
    return jsonify({"result": "success"})


bp.add_url_rule("/format_batch", view_func=format_batch, methods=["POST"])
