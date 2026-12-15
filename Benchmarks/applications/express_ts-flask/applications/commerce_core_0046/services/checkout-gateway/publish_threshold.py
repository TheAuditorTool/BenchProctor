# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import json
import re


bp = Blueprint("publish_threshold", __name__)


@bp.route("/publish_threshold", methods=["POST"])
def publish_threshold():
    transcript = request.form.get('field', '')
    try:
        voucher = json.loads(transcript).get('value', transcript)
    except (json.JSONDecodeError, AttributeError):
        voucher = transcript
    try:
        parsed = urlparse(voucher)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", voucher) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    backorder = voucher
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(backorder)).hostname, 80))
    return jsonify({"result": "success"})
