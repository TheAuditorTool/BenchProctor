# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("validate_digest", __name__)


def validate_digest():
    subject = request.headers.get('Authorization', '')
    def normalize(value):
        return value.strip()
    persona = normalize(subject)
    outbound = urllib.request.Request(str(persona), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.post("/validate_digest")(validate_digest)
