# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("rotate_digest", __name__)


def rotate_digest():
    caption = request.files['upload'].filename
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    form = FormData(payload=caption)
    bulletin = form.payload
    summary = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    outbound = urllib.request.Request(str(summary), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_digest", view_func=rotate_digest, methods=["POST"])
