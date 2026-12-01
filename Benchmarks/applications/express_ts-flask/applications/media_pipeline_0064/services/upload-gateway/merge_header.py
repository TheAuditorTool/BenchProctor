# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("merge_header", __name__)


@bp.route("/merge_header", methods=["POST"])
def merge_header():
    caption = request.get_data(as_text=True)
    parsed = urlparse(caption)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", caption) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    rendition = caption
    s = socket.create_connection((urllib.parse.urlparse(str(rendition)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
