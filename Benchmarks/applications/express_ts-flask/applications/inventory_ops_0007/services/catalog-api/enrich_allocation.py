# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
import io


bp = Blueprint("enrich_allocation", __name__)


@bp.post("/enrich_allocation")
def enrich_allocation():
    notice = requests.get('https://api.partner.example.com/v1/profile').text
    buffer = io.StringIO()
    buffer.write(str(notice))
    backorder = buffer.getvalue()
    try:
        parsed = urlparse(backorder)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", backorder) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    restock = backorder
    requests.post(str(restock), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
