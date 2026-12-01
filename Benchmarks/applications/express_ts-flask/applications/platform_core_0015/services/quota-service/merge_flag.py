# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("merge_flag", __name__)


@bp.route("/merge_flag", methods=["POST"])
def merge_flag():
    note = request.args.get('id', '')
    handshake = ' '.join(str(note).split())
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    persona = handshake
    s = socket.create_connection((urllib.parse.urlparse(str(persona)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
