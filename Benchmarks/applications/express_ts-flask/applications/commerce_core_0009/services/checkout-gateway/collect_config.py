# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("collect_config", __name__)


@bp.route("/collect_config", methods=["POST"])
def collect_config():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    backorder = paragraph if paragraph else 'default'
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    voucher = backorder
    s = socket.create_connection((urllib.parse.urlparse(str(voucher)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
