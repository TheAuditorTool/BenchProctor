# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("enforce_quota", __name__)


@bp.route("/enforce_quota", methods=["POST"])
def enforce_quota():
    quotation = (request.get_json(silent=True) or {}).get("platform_payload", "")
    parsed = urlparse(quotation)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", quotation) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    persona = quotation
    requests.get(str(persona), allow_redirects=False)
    return jsonify({"result": "success"})
