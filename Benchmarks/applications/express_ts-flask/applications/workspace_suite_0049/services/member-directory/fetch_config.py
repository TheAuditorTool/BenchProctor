# SPDX-License-Identifier: Apache-2.0
import json
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("fetch_config", __name__)


@bp.route("/fetch_config", methods=["POST"])
def fetch_config():
    synopsis = (request.get_json(silent=True) or {}).get('payload', '')
    transcript = json.loads(synopsis).get('value', '')
    parsed = urlparse(transcript)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", transcript) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    footnote = transcript
    requests.get(str(footnote), allow_redirects=False)
    return jsonify({"result": "success"})
