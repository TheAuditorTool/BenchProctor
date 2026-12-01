# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("update_cart", __name__)


@bp.route("/update_cart", methods=["POST"])
def update_cart():
    snippet = (request.get_json(silent=True) or {}).get("orders_payload", "")
    parsed = urlparse(snippet)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", snippet) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    backorder = snippet
    requests.get(str(backorder), allow_redirects=False)
    return jsonify({"result": "success"})
