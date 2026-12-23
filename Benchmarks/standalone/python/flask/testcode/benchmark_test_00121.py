# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_locations", __name__)


@bp.post("/reconcile", endpoint="locations_reconcile")
def reconcile_locations():
    requested = request.args.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    memo = (request.get_json(silent=True) or {}).get('payload', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = ' '.join(str(memo).split())
    chunk_lot = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = chunk_lot.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as heading:
        heading.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success", "area": requested})
