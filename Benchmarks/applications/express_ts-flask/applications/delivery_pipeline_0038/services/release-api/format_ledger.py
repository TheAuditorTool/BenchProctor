# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("format_ledger", __name__)


def format_ledger():
    heading = (request.get_json(silent=True) or {}).get('payload', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    kind = 'json' if str(heading).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            transcript = str(heading).strip()
        case _:
            transcript = str(heading)
    try:
        parsed = urlparse(transcript)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", transcript) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    httpx.request('GET', str(transcript), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/format_ledger", view_func=format_ledger, methods=["POST"])
