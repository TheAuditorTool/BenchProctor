# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


request_state: dict[str, str] = {}

bp = Blueprint("prune_connector", __name__)


@bp.post("/prune_connector")
def prune_connector():
    note = request.headers.get('X-Custom-Header', '')
    request_state['last_input'] = note
    handshake = request_state['last_input']
    try:
        parsed = urlparse(handshake)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", handshake) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    blurb = handshake
    with httpx.Client(base_url=str(blurb), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
