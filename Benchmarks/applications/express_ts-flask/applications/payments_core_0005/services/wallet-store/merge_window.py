# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("merge_window", __name__)


def merge_window():
    transcript = (request.get_json(silent=True) or {}).get('payload', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    pending = list(str(transcript).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    disbursement = ','.join(collected)
    try:
        parsed = urlparse(disbursement)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", disbursement) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(disbursement), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/merge_window")(merge_window)
