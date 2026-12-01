# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("validate_schedule", __name__)


@bp.route("/validate_schedule", methods=["POST"])
def validate_schedule():
    snippet = request.headers.get('X-Custom-Header', '')
    if snippet:
        grievance = snippet
    else:
        grievance = ''
    parsed = urlparse(grievance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", grievance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    inquiry = grievance
    requests.get(str(inquiry), allow_redirects=False)
    return jsonify({"result": "success"})
