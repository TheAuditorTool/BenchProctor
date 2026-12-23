# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("notify_purchases", __name__)


@bp.post("/notify", endpoint="purchases_notify")
def notify_purchases():
    heading = request.headers.get('Authorization', '')
    def resolve_stack(draft_item):
        return draft_item.strip()
    data = resolve_stack(heading)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
