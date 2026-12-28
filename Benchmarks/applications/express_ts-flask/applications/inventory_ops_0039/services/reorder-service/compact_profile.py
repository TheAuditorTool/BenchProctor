# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("compact_profile", __name__)


def compact_profile():
    snippet = (request.get_json(silent=True) or {}).get('payload', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    backorder = [item for item in [snippet, None] if item is not None][0]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(backorder), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(backorder)).hostname, 80))
    return jsonify({"result": "success"})


bp.post("/compact_profile")(compact_profile)
