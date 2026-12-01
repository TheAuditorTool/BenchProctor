# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("fetch_snapshot", __name__)


@bp.route("/fetch_snapshot", methods=["POST"])
def fetch_snapshot():
    synopsis = request.files['upload'].filename
    if synopsis:
        transcript = synopsis
    else:
        transcript = ''
    parsed = urlparse(transcript)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", transcript) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    footnote = transcript
    requests.get(str(footnote), allow_redirects=False)
    return jsonify({"result": "success"})
