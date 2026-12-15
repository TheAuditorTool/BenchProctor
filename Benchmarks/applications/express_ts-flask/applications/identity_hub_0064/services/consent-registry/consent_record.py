# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("record_consent", __name__)


@bp.post("/record_consent")
def record_consent():
    remark = (request.get_json(silent=True) or {}).get("identity_payload", "")
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    outbound = urllib.request.Request(str(remark), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
