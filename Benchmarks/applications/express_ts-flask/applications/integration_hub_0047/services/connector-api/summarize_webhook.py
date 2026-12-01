# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("summarize_webhook", __name__)


@bp.route("/summarize_webhook", methods=["POST"])
def summarize_webhook():
    subtitle = request.headers.get('Host', '')
    handshake, _sep, _rest = str(subtitle).partition('\x00')
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    notice = handshake
    requests.get(str(notice), allow_redirects=False)
    return jsonify({"result": "success"})
