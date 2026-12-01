# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
from app_runtime import db


bp = Blueprint("summarize_checkpoint", __name__)


@bp.route("/summarize_checkpoint", methods=["POST"])
def summarize_checkpoint():
    excerpt = db.fetch_one('SELECT name FROM users LIMIT 1')
    if excerpt:
        handshake = excerpt
    else:
        handshake = ''
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    wording = handshake
    requests.get(str(wording), allow_redirects=False)
    return jsonify({"result": "success"})
