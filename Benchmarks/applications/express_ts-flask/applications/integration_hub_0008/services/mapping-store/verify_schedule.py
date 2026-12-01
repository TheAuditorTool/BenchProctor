# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("verify_schedule", __name__)


@bp.route("/verify_schedule", methods=["POST"])
def verify_schedule():
    preface = request.cookies.get('session_token', '')
    handshake = str(preface).replace('\x00', '')
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    paragraph = handshake
    s = socket.create_connection((urllib.parse.urlparse(str(paragraph)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
