# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("enrich_index", __name__)


@bp.route("/enrich_index", methods=["POST"])
def enrich_index():
    excerpt = (request.get_json(silent=True) or {}).get('payload', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    consignment = '%s' % (excerpt,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(consignment), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
