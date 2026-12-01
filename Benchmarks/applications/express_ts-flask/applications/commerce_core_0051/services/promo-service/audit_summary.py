# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("audit_summary", __name__)


@bp.route("/audit_summary", methods=["POST"])
def audit_summary():
    summary = request.files['upload'].filename
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(summary)
    voucher = collected
    parsed = urlparse(voucher)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", voucher) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    backorder = voucher
    requests.get(str(backorder), allow_redirects=False)
    return jsonify({"result": "success"})
