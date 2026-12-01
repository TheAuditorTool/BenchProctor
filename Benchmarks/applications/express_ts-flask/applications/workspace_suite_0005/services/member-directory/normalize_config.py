# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("normalize_config", __name__)


@bp.route("/normalize_config", methods=["POST"])
def normalize_config():
    citation = request.headers.get('X-Forwarded-For', '')
    if citation:
        snippet = citation
    else:
        snippet = ''
    parsed = urlparse(snippet)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", snippet) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    caption = snippet
    s = socket.create_connection((urllib.parse.urlparse(str(caption)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
