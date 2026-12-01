# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("queue_retry", __name__)


@bp.route("/queue_retry", methods=["POST"])
def queue_retry():
    note = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    parsed = urlparse(note)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", note) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    caption = note
    s = socket.create_connection((urllib.parse.urlparse(str(caption)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
