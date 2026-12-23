# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("collect_header", __name__)


@bp.route("/collect_header", methods=["POST"])
def collect_header():
    transcript = request.headers.get('X-Forwarded-Host', '')
    def normalize(value):
        return value.strip()
    handshake = normalize(transcript)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(handshake), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
