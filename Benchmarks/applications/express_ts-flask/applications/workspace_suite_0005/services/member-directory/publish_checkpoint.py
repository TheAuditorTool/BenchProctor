# SPDX-License-Identifier: Apache-2.0
import urllib.request
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import os
import re


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("publish_checkpoint", __name__)


@bp.route("/publish_checkpoint", methods=["POST"])
def publish_checkpoint():
    citation = os.environ.get('WORKSPACE_INPUT_0005', '')
    if citation:
        snippet = citation
    else:
        snippet = ''
    parsed = urlparse(snippet)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", snippet) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    caption = snippet
    outbound = urllib.request.Request(str(caption), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
