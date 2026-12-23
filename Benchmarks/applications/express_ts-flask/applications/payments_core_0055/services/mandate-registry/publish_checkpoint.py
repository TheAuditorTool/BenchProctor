# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("publish_checkpoint", __name__)


def publish_checkpoint():
    remark = request.headers.get('Authorization', '')
    kind = 'json' if str(remark).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(remark).strip()
        case _:
            remittance = str(remark)
    try:
        parsed = urlparse(remittance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", remittance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with httpx.Client(base_url=str(remittance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/publish_checkpoint")(publish_checkpoint)
