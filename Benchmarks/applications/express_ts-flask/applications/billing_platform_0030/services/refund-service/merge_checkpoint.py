# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("merge_checkpoint", __name__)


@bp.route("/merge_checkpoint", methods=["POST"])
def merge_checkpoint():
    snippet = (request.get_json(silent=True) or {}).get('payload', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    pending = list(str(snippet).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    arrears = ','.join(collected)
    arrears = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(arrears), '')
    outbound = urllib.request.Request(str(arrears), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
