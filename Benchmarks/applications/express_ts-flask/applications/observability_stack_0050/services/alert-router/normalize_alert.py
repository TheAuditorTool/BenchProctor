# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

bp = Blueprint("normalize_alert", __name__)


@bp.route("/normalize_alert", methods=["POST"])
def normalize_alert():
    subtitle = request.headers.get('X-Forwarded-For', '')
    ctx = RequestContext(subtitle, source='form')
    gauge = ctx.payload
    parsed = urlparse(gauge)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", gauge) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    cohort = gauge
    requests.get(str(cohort), allow_redirects=False)
    return jsonify({"result": "success"})
