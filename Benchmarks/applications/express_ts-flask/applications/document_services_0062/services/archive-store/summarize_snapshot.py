# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, jsonify
from app_runtime import db


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("summarize_snapshot", __name__)


@bp.post("/summarize_snapshot")
def summarize_snapshot():
    excerpt = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    dossier = ' '.join(str(excerpt).split())
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dossier = destinations.get(str(dossier), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(dossier), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
