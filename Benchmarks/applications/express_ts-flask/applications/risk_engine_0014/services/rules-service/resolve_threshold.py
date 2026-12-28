# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("resolve_threshold", __name__)


@bp.post("/resolve_threshold")
def resolve_threshold():
    summary = (request.get_json(silent=True) or {}).get('payload', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    if summary:
        grievance = summary
    else:
        grievance = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(grievance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
