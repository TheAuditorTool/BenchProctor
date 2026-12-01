# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

bp = Blueprint("audit_digest", __name__)


@bp.route("/audit_digest", methods=["POST"])
def audit_digest():
    caption = request.args.get('id', '')
    ctx = RequestContext(caption, source='form')
    bulletin = ctx.payload
    parsed = urlparse(bulletin)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", bulletin) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    note = bulletin
    requests.get(str(note), allow_redirects=False)
    return jsonify({"result": "success"})
