# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import jsonschema


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("enrich_ledger", __name__)


def enrich_ledger():
    citation = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    preface = destinations.get(str(persona), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(preface), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.post("/enrich_ledger")(enrich_ledger)
