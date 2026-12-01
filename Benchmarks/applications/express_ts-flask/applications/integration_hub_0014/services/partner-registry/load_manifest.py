# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("load_manifest", __name__)


@bp.route("/load_manifest", methods=["POST"])
def load_manifest():
    excerpt = request.form.get('multipart_field', '')
    form = FormData(payload=excerpt)
    handshake = form.payload
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    wording = handshake
    s = socket.create_connection((urllib.parse.urlparse(str(wording)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
