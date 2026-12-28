# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("validate_threshold", __name__)


def validate_threshold():
    note = request.headers.get('X-Custom-Header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    note = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(note), '')
    outbound = urllib.request.Request(str(note), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.post("/validate_threshold")(validate_threshold)
