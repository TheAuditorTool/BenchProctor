# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, jsonify
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("validate_snapshot", __name__)


@bp.route("/validate_snapshot", methods=["POST"])
def validate_snapshot():
    synopsis = db.fetch_one('SELECT name FROM users LIMIT 1')
    transcript = RequestPayload(synopsis).value
    outbound = urllib.request.Request(str(transcript), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
