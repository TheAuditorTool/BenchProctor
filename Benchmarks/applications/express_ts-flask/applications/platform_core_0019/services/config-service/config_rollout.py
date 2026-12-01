# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("rollout_config", __name__)


@bp.route("/rollout_config", methods=["POST"])
def rollout_config():
    subject = (request.get_json(silent=True) or {}).get("platform_payload", "")
    parsed = urlparse(subject)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", subject) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    handshake = subject
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
