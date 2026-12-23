# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("normalize_batch", __name__)


@bp.post("/normalize_batch")
def normalize_batch():
    memo = request.args.get('id', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(memo)
    verdict = collected
    try:
        parsed = urlparse(verdict)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", verdict) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    httpx.request('GET', str(verdict), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
