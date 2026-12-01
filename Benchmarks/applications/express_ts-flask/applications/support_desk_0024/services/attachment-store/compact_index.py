# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("compact_index", __name__)


@bp.route("/compact_index", methods=["POST"])
def compact_index():
    summary = request.headers.get('User-Agent', '')
    parsed = urlparse(summary)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", summary) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    inquiry = summary
    requests.get(str(inquiry), allow_redirects=False)
    return jsonify({"result": "success"})
