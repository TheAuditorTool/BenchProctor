# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("annotate_snapshot", __name__)


@bp.route("/annotate_snapshot", methods=["POST"])
def annotate_snapshot():
    summary = request.headers.get('X-Custom-Header', '')
    if summary:
        remittance = summary
    else:
        remittance = ''
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    ledger = remittance
    s = socket.create_connection((urllib.parse.urlparse(str(ledger)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
