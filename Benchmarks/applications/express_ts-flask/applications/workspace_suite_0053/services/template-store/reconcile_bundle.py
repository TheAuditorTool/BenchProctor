# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("reconcile_bundle", __name__)


@bp.route("/reconcile_bundle", methods=["POST"])
def reconcile_bundle():
    tagline = request.cookies.get('session_token', '')
    parts = str(tagline).split(',')
    memo = ' '.join(parts)
    parsed = urlparse(memo)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", memo) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    note = memo
    requests.get(str(note), allow_redirects=False)
    return jsonify({"result": "success"})
