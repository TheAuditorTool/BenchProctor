# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import jsonschema


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("validate_checkpoint", __name__)


@bp.post("/validate_checkpoint")
def validate_checkpoint():
    notice = request.headers.get('Referer', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    disbursement = str(notice).replace('\x00', '')
    outbound = urllib.request.Request(str(disbursement), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})
