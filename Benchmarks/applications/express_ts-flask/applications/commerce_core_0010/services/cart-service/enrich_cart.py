# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


def trim_value(value):
    return value.strip() if isinstance(value, str) else str(value)

bp = Blueprint("enrich_cart", __name__)


@bp.route("/enrich_cart", methods=["POST"])
def enrich_cart():
    transcript = request.args.get('id', '')
    voucher = trim_value(transcript)
    parsed = urlparse(voucher)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", voucher) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    backorder = voucher
    requests.get(str(backorder), allow_redirects=False)
    return jsonify({"result": "success"})
