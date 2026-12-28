# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("post_ledger_entry", __name__)


@bp.route("/post_ledger_entry", methods=["POST"])
def post_ledger_entry():
    arrears = (request.get_json(silent=True) or {}).get("billing_payload", "")
    outbound = urllib.request.Request(str(arrears), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
