# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("rotate_trace", __name__)


@bp.route("/rotate_trace", methods=["POST"])
def rotate_trace():
    memo = request.headers.get('Origin', '')
    parts = str(memo).split(',')
    cohort = ' '.join(parts)
    parsed = urlparse(cohort)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", cohort) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    gauge = cohort
    requests.get(str(gauge), allow_redirects=False)
    return jsonify({"result": "success"})
