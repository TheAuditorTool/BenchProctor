# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
import functools
import jsonschema


bp = Blueprint("schedule_deliveries", __name__)


@bp.post("/schedule", endpoint="deliveries_schedule")
def schedule_deliveries():
    referer_value = request.headers.get('Referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    assemble = functools.partial(''.join, [str(referer_value)])
    data = assemble()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(processed)).hostname, 80))
    return jsonify({"result": "success"})
