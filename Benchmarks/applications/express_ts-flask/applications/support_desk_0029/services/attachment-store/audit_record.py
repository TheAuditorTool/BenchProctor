# SPDX-License-Identifier: Apache-2.0
import urllib.request
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("audit_record", __name__)


@bp.route("/audit_record", methods=["POST"])
def audit_record():
    transcript = request.args.get('id', '')
    strip_value = lambda v: v.strip()
    inquiry = strip_value(transcript)
    parsed = urlparse(inquiry)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", inquiry) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    grievance = inquiry
    outbound = urllib.request.Request(str(grievance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
