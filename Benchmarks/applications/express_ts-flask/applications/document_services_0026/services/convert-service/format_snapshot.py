# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("format_snapshot", __name__)


def format_snapshot():
    preface = request.cookies.get('session_token', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    addendum = [item for item in [preface, None] if item is not None][0]
    try:
        parsed = urlparse(addendum)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", addendum) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(addendum)).hostname, 80))
    return jsonify({"result": "success"})


bp.post("/format_snapshot")(format_snapshot)
