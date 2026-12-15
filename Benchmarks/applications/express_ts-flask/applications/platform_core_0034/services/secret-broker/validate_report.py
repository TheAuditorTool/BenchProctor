# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import urllib.request
from flask import Blueprint, request, jsonify
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("validate_report", __name__)


@bp.route("/validate_report", methods=["POST"])
def validate_report():
    subtitle = request.headers.get('Origin', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    form = FormData(payload=subtitle)
    handshake = form.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(persona), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
