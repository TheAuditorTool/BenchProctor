# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
import io


bp = Blueprint("annotate_message", __name__)


@bp.post("/annotate_message")
def annotate_message():
    headline = request.cookies.get('session_token', '')
    buffer = io.StringIO()
    buffer.write(str(headline))
    bulletin = buffer.getvalue()
    try:
        parsed = urlparse(bulletin)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", bulletin) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(bulletin), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
