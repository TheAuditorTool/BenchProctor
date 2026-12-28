# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

bp = Blueprint("format_snapshot", __name__)


@bp.post("/format_snapshot")
def format_snapshot():
    paragraph = request.headers.get('X-Custom-Header', '')
    ctx = RequestContext(paragraph, source='form')
    montage = ctx.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    montage = destinations.get(str(montage), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(montage), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
