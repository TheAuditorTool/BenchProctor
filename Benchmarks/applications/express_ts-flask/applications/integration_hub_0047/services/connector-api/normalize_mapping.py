# SPDX-License-Identifier: Apache-2.0
import urllib.request
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import json
import re
from app_runtime import db


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("normalize_mapping", __name__)


@bp.route("/normalize_mapping", methods=["POST"])
def normalize_mapping():
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')
    try:
        handshake = json.loads(subtitle).get('value', subtitle)
    except (json.JSONDecodeError, AttributeError):
        handshake = subtitle
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    notice = handshake
    outbound = urllib.request.Request(str(notice), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
