# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, jsonify
import re
from app_runtime import db


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("audit_config", __name__)


def audit_config():
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    summary = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    outbound = urllib.request.Request(str(summary), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.post("/audit_config")(audit_config)
