# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("format_fulfillment", __name__)


@bp.route("/format_fulfillment", methods=["POST"])
def format_fulfillment():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    backorder = '%s' % (paragraph,)
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    voucher = backorder
    requests.get(str(voucher), allow_redirects=False)
    return jsonify({"result": "success"})
