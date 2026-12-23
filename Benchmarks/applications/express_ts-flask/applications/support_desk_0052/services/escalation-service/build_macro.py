# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("build_macro", __name__)


@bp.route("/build_macro", methods=["POST"])
def build_macro():
    blurb = request.files['upload'].read().decode('utf-8', 'ignore')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(blurb)
    inquiry = collected
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    inquiry = destinations.get(str(inquiry), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(inquiry), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
