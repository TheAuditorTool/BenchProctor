# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("compact_profile", __name__)


@bp.route("/compact_profile", methods=["POST"])
def compact_profile():
    caption = request.headers.get('User-Agent', '')
    parts = str(caption).split(',')
    bulletin = ' '.join(parts)
    parsed = urlparse(bulletin)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", bulletin) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    note = bulletin
    requests.get(str(note), allow_redirects=False)
    return jsonify({"result": "success"})
