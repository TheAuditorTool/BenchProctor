# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
from pydantic import create_model


request_state: dict[str, str] = {}
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("collect_summary", __name__)


@bp.route("/collect_summary", methods=["POST"])
def collect_summary():
    memo = request.args.get('id', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    request_state['last_input'] = memo
    subject = request_state['last_input']
    outbound = urllib.request.Request(str(subject), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
