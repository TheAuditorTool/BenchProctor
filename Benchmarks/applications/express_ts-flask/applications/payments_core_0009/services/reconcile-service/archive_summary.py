# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
import io
from pydantic import create_model


bp = Blueprint("archive_summary", __name__)


def archive_summary():
    headline = request.get_data(as_text=True)
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    buffer = io.StringIO()
    buffer.write(str(headline))
    ledger = buffer.getvalue()
    try:
        parsed = urlparse(ledger)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", ledger) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    remittance = ledger
    requests.head(str(remittance), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_summary", view_func=archive_summary, methods=["POST"])
