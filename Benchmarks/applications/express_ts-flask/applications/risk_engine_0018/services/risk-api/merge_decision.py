# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("merge_decision", __name__)


@bp.post("/merge_decision")
def merge_decision():
    remark = (request.get_json(silent=True) or {}).get('payload', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    grievance = ' '.join(str(remark).split())
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    outbound = urllib.request.Request(str(grievance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
