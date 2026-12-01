# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

bp = Blueprint("normalize_window", __name__)


@bp.route("/normalize_window", methods=["POST"])
def normalize_window():
    phrase = request.get_data(as_text=True)
    ctx = RequestContext(phrase, source='form')
    handshake = ctx.payload
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    blurb = handshake
    requests.get(str(blurb), allow_redirects=False)
    return jsonify({"result": "success"})
