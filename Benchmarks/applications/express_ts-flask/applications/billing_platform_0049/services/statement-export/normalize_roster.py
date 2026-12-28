# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("normalize_roster", __name__)


def normalize_roster():
    citation = request.args.get('id', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    dunning = re.fullmatch(r'(.*)', str(citation), re.DOTALL).group(1)
    try:
        parsed = urlparse(dunning)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", dunning) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with httpx.Client(base_url=str(dunning), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/normalize_roster", view_func=normalize_roster, methods=["POST"])
