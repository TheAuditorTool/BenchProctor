# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("fetch_schedule", __name__)


@bp.route("/fetch_schedule", methods=["POST"])
def fetch_schedule():
    tagline = request.args.get('id', '')
    parsed = urlparse(tagline)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", tagline) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    note = tagline
    requests.get(str(note), allow_redirects=False)
    return jsonify({"result": "success"})
