# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("format_bundle", __name__)


@bp.post("/format_bundle")
def format_bundle():
    caption = request.form.get('multipart_field', '')
    strip_value = lambda v: v.strip()
    subject = strip_value(caption)
    subject = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(subject), '')
    outbound = urllib.request.Request(str(subject), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
