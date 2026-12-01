# SPDX-License-Identifier: Apache-2.0
import urllib.request
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("fetch_threshold", __name__)


@bp.route("/fetch_threshold", methods=["POST"])
def fetch_threshold():
    synopsis = request.get_data(as_text=True)
    reader = make_reader(synopsis)
    summary = reader()
    parsed = urlparse(summary)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", summary) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    headline = summary
    outbound = urllib.request.Request(str(headline), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
