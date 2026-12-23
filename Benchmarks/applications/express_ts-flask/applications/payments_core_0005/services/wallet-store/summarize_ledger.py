# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("summarize_ledger", __name__)


def summarize_ledger():
    transcript = request.headers.get('Origin', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    def normalize(value):
        return value.strip()
    disbursement = normalize(transcript)
    disbursement = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(disbursement), '')
    outbound = urllib.request.Request(str(disbursement), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.post("/summarize_ledger")(summarize_ledger)
