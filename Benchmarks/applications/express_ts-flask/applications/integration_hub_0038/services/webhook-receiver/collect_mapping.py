# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import socket
import urllib.parse
import re
from app_runtime import db


bp = Blueprint("collect_mapping", __name__)


@bp.route("/collect_mapping", methods=["POST"])
def collect_mapping():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    handshake = [item for item in [passage, None] if item is not None][0]
    try:
        parsed = urlparse(handshake)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", handshake) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    caption = handshake
    s = socket.create_connection((urllib.parse.urlparse(str(caption)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
