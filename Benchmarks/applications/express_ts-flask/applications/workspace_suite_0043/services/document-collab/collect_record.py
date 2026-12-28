# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("collect_record", __name__)


def collect_record():
    note = request.files['upload'].filename
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    footnote = ','.join(parts)
    try:
        parsed = urlparse(footnote)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", footnote) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(footnote)).hostname, 80))
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_record", view_func=collect_record, methods=["POST"])
