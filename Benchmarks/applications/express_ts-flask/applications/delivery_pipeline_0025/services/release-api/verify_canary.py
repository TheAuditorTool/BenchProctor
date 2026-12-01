# SPDX-License-Identifier: Apache-2.0
import urllib.request
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("verify_canary", __name__)


@bp.route("/verify_canary", methods=["POST"])
def verify_canary():
    note = request.files['upload'].filename
    ctx = RequestContext(note, source='form')
    footnote = ctx.payload
    parsed = urlparse(footnote)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", footnote) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    preface = footnote
    outbound = urllib.request.Request(str(preface), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
